#!/usr/bin/env node
/**
 * Marp Slide Generator
 * JSON + Handlebars → Marp Markdown
 */
const fs = require('fs');
const path = require('path');
const Handlebars = require('handlebars');

// ===== 設定 =====
const TEMPLATES_DIR = path.join(__dirname, 'templates');
const TEMPLATE_INDEX = buildTemplateIndex();

// ===== Handlebars ヘルパー登録 =====

// 配列の各要素を箇条書きに変換
Handlebars.registerHelper('bulletList', function(items) {
  if (!items || !Array.isArray(items)) return '';
  return items.map(item => `- ${item}`).join('\n');
});

// 条件付きレンダリング
Handlebars.registerHelper('ifExists', function(value, options) {
  return value ? options.fn(this) : options.inverse(this);
});

// 配列ループ用（インデックス付き）
Handlebars.registerHelper('eachWithIndex', function(array, options) {
  let result = '';
  if (array && array.length > 0) {
    array.forEach((item, index) => {
      result += options.fn({ ...item, _index: index, _first: index === 0, _last: index === array.length - 1 });
    });
  }
  return result;
});

// JSON値のエスケープ（Marp用）
Handlebars.registerHelper('raw', function(value) {
  return new Handlebars.SafeString(value || '');
});

// 数値加算ヘルパー（STEPの番号表示用）
Handlebars.registerHelper('add', function(a, b) {
  return a + b;
});

// 等価比較ヘルパー
Handlebars.registerHelper('eq', function(a, b) {
  return a === b;
});

// 剰余ヘルパー（modulo）
Handlebars.registerHelper('mod', function(a, b) {
  return a % b;
});

// 減算ヘルパー（画像:テキスト比率計算用）
Handlebars.registerHelper('subtract', function(a, b) {
  return a - b;
});

// 配列の長さを取得
Handlebars.registerHelper('length', function(array) {
  if (!array || !Array.isArray(array)) return 0;
  return array.length;
});

// 大なり比較（greater than）
Handlebars.registerHelper('gt', function(a, b) {
  return a > b;
});

// ===== メイン処理 =====

function buildTemplateIndex() {
  const index = new Map();
  const walk = dir => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (!entry.isFile() || !entry.name.endsWith('.hbs')) continue;
      const name = path.basename(entry.name, '.hbs');
      if (index.has(name)) {
        console.warn(`⚠️ テンプレート名が重複しています: ${name} (${index.get(name)} / ${fullPath})`);
        continue;
      }
      index.set(name, fullPath);
    }
  };

  if (fs.existsSync(TEMPLATES_DIR)) {
    walk(TEMPLATES_DIR);
  }
  return index;
}

// テンプレートからフィールド名を抽出する関数
function extractTemplateFields(templateSrc) {
  const result = {
    topLevel: new Set(),
    arrayItemFields: {} // { arrayName: Set of field names }
  };

  // {{{fieldName}}} または {{fieldName}} パターンを抽出（ヘルパー以外）
  // ドット記法（case.image.src）も含む
  const variablePattern = /\{\{\{?([a-zA-Z_][a-zA-Z0-9_.]*)\}\}\}?/g;
  let match;
  while ((match = variablePattern.exec(templateSrc)) !== null) {
    const fieldName = match[1];
    // 予約語・ヘルパーを除外
    const reserved = ['if', 'unless', 'each', 'with', 'else', 'this', 'true', 'false', 'null', 'undefined', 'first', 'last', 'index', 'add', 'eq', 'gt', 'mod', 'subtract', 'length'];
    if (!reserved.includes(fieldName)) {
      // ドット記法の場合はルートフィールド名を追加
      const rootField = fieldName.split('.')[0];
      result.topLevel.add(rootField);
    }
  }

  // 配列インデックスアクセスパターン: {{nodes.[0].field}} や {{{edges.[1].label}}}
  // nodes.[0].number のような形式を nodes として認識
  const arrayIndexPattern = /\{\{\{?([a-zA-Z_][a-zA-Z0-9_]*)\.\[\d+\][a-zA-Z0-9_.\[\]]*\}\}\}?/g;
  while ((match = arrayIndexPattern.exec(templateSrc)) !== null) {
    const arrayName = match[1];
    result.topLevel.add(arrayName);
  }

  // {{#if array.[index].field}} パターンも検出
  const ifArrayIndexPattern = /\{\{#if\s+([a-zA-Z_][a-zA-Z0-9_]*)\.\[\d+\]/g;
  while ((match = ifArrayIndexPattern.exec(templateSrc)) !== null) {
    const arrayName = match[1];
    result.topLevel.add(arrayName);
  }

  // {{#each items}} や {{#each left.lines}} のような配列フィールドを抽出（ネストを考慮）
  const eachStartPattern = /\{\{#each\s+([a-zA-Z_][a-zA-Z0-9_.]*)\}\}/g;
  let eachStart;
  while ((eachStart = eachStartPattern.exec(templateSrc)) !== null) {
    const fullPath = eachStart[1];
    const arrayName = fullPath.split('.')[0]; // ドット記法の場合はルートフィールド名を抽出
    const startIdx = eachStart.index + eachStart[0].length;

    // ネストレベルを追跡して正しい終了位置を見つける
    let depth = 1;
    let searchIdx = startIdx;
    let eachContent = null;

    while (depth > 0 && searchIdx < templateSrc.length) {
      const openMatch = templateSrc.indexOf('{{#each ', searchIdx);
      const closeMatch = templateSrc.indexOf('{{/each}}', searchIdx);

      if (closeMatch === -1) break;

      if (openMatch !== -1 && openMatch < closeMatch) {
        depth++;
        searchIdx = openMatch + 8;
      } else {
        depth--;
        if (depth === 0) {
          eachContent = templateSrc.substring(startIdx, closeMatch);
        }
        searchIdx = closeMatch + 9;
      }
    }

    if (!eachContent) continue;

    result.topLevel.add(arrayName);

    // each ブロック内のフィールドを抽出（ネストされたeachブロックを除外）
    const itemFields = new Set();
    const reserved = ['if', 'unless', 'each', 'with', 'else', 'this', 'true', 'false', 'null', 'undefined', 'first', 'last', 'index', 'add', 'eq', 'gt', 'mod', 'subtract', 'length'];

    // ネストされたeachブロックを除いた部分からフィールドを抽出
    // ネストされたeachブロックを一時的に置換して除外
    let contentWithoutNestedEach = eachContent;
    const nestedEachRegex = /\{\{#each\s+[a-zA-Z_][a-zA-Z0-9_]*\}\}[\s\S]*?\{\{\/each\}\}/g;
    contentWithoutNestedEach = contentWithoutNestedEach.replace(nestedEachRegex, '');

    // 変数パターン: {{{field}}} または {{field}}（ドット記法も含む）
    const itemFieldPattern = /\{\{\{?([a-zA-Z_][a-zA-Z0-9_.]*)\}\}\}?/g;
    let itemMatch;
    while ((itemMatch = itemFieldPattern.exec(contentWithoutNestedEach)) !== null) {
      const fieldName = itemMatch[1];
      if (!reserved.includes(fieldName)) {
        // ドット記法の場合はルートフィールド名を追加
        const rootField = fieldName.split('.')[0];
        itemFields.add(rootField);
      }
    }

    // {{#if field}} パターン（条件付きフィールド、ドット記法も含む）
    const ifInEachPattern = /\{\{#if\s+([a-zA-Z_][a-zA-Z0-9_.]*)\}\}/g;
    while ((itemMatch = ifInEachPattern.exec(contentWithoutNestedEach)) !== null) {
      const fieldName = itemMatch[1];
      if (!reserved.includes(fieldName)) {
        const rootField = fieldName.split('.')[0];
        itemFields.add(rootField);
      }
    }

    // {{#if (eq field 'value')}} パターン（ヘルパー関数内の引数）
    const helperArgPattern = /\{\{#(?:if|unless)\s+\([a-zA-Z]+\s+([a-zA-Z_][a-zA-Z0-9_.]*)\s/g;
    while ((itemMatch = helperArgPattern.exec(contentWithoutNestedEach)) !== null) {
      const fieldName = itemMatch[1];
      if (!reserved.includes(fieldName)) {
        const rootField = fieldName.split('.')[0];
        itemFields.add(rootField);
      }
    }

    // {{{this.field}}} パターン（配列要素のフィールド参照）
    const thisFieldPattern = /\{\{\{?this\.([a-zA-Z_][a-zA-Z0-9_]*)\}\}\}?/g;
    while ((itemMatch = thisFieldPattern.exec(contentWithoutNestedEach)) !== null) {
      const fieldName = itemMatch[1];
      if (!reserved.includes(fieldName)) {
        itemFields.add(fieldName);
      }
    }

    // ../field パターン（配列内から親の配列要素フィールドへの参照）
    // ネストされたeach内からの参照も含めるため、eachContent全体を検索
    const parentFieldInArrayPattern = /\.\.\/([a-zA-Z_][a-zA-Z0-9_]*)(?![a-zA-Z0-9_\/])/g;
    while ((itemMatch = parentFieldInArrayPattern.exec(eachContent)) !== null) {
      const fieldName = itemMatch[1];
      if (!reserved.includes(fieldName)) {
        itemFields.add(fieldName);
      }
    }

    // ネストされた{{#each nestedArray}}も配列要素のフィールドとして認識
    const nestedEachPattern = /\{\{#each\s+([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;
    while ((itemMatch = nestedEachPattern.exec(eachContent)) !== null) {
      const nestedArrayName = itemMatch[1];
      if (!reserved.includes(nestedArrayName)) {
        itemFields.add(nestedArrayName);
      }
    }

    // 既存のフィールドセットがあればマージ、なければ新規作成
    if (result.arrayItemFields[arrayName]) {
      for (const field of itemFields) {
        result.arrayItemFields[arrayName].add(field);
      }
    } else {
      result.arrayItemFields[arrayName] = itemFields;
    }
  }

  // {{#if fieldName}} のような条件フィールドも抽出
  const ifPattern = /\{\{#if\s+([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;
  while ((match = ifPattern.exec(templateSrc)) !== null) {
    const fieldName = match[1];
    const reserved = ['first', 'last', 'index'];
    if (!reserved.includes(fieldName)) {
      result.topLevel.add(fieldName);
    }
  }

  // {{#if (eq fieldName 'value')}} パターン（トップレベルのヘルパー関数内引数）
  const reserved = ['if', 'unless', 'each', 'with', 'else', 'this', 'true', 'false', 'null', 'undefined', 'first', 'last', 'index', 'add', 'eq', 'gt', 'mod', 'subtract', 'length'];
  const topLevelHelperPattern = /\{\{#(?:if|unless)\s+\([a-zA-Z]+\s+([a-zA-Z_][a-zA-Z0-9_.]*)\s/g;
  while ((match = topLevelHelperPattern.exec(templateSrc)) !== null) {
    const fieldName = match[1];
    if (!reserved.includes(fieldName)) {
      const rootField = fieldName.split('.')[0];
      result.topLevel.add(rootField);
    }
  }

  // ../../fieldName パターン（ネストされたeach内から親スコープへの参照）
  const parentRefPattern = /\.\.\/\.\.\/([a-zA-Z_][a-zA-Z0-9_]*)/g;
  while ((match = parentRefPattern.exec(templateSrc)) !== null) {
    const fieldName = match[1];
    if (!reserved.includes(fieldName)) {
      result.topLevel.add(fieldName);
    }
  }

  // ../fieldName パターン（1階層上への参照）
  const singleParentRefPattern = /\.\.\/([a-zA-Z_][a-zA-Z0-9_]*)(?![a-zA-Z0-9_\/])/g;
  while ((match = singleParentRefPattern.exec(templateSrc)) !== null) {
    const fieldName = match[1];
    if (!reserved.includes(fieldName)) {
      result.topLevel.add(fieldName);
    }
  }

  return result;
}

// JSONデータのフィールドを抽出する関数（ネストしたオブジェクトは展開しない）
function extractDataFields(data, prefix = '') {
  const fields = new Set();
  if (!data || typeof data !== 'object') return fields;

  for (const key of Object.keys(data)) {
    fields.add(key);
  }
  return fields;
}

// テンプレートとデータの不一致をチェック
function validateTemplateData(templateName, templateSrc, data, slideIndex) {
  const templateInfo = extractTemplateFields(templateSrc);
  const dataFields = extractDataFields(data);
  const warnings = [];

  // トップレベル: データにあるがテンプレートで使われていないフィールド
  const unusedFields = [];
  for (const field of dataFields) {
    if (!templateInfo.topLevel.has(field)) {
      unusedFields.push(field);
    }
  }

  if (unusedFields.length > 0) {
    warnings.push({
      type: 'unused',
      message: `スライド${slideIndex + 1} (${templateName}): JSONフィールド [${unusedFields.join(', ')}] はテンプレートで使用されていません`,
      fields: unusedFields
    });
  }

  // 配列内のフィールドをチェック（全要素を集約してチェック）
  for (const [arrayName, expectedItemFields] of Object.entries(templateInfo.arrayItemFields)) {
    if (data[arrayName] && Array.isArray(data[arrayName]) && data[arrayName].length > 0) {
      // 全要素のフィールドを集約
      const allActualFields = new Set();
      for (const item of data[arrayName]) {
        if (item && typeof item === 'object') {
          for (const field of Object.keys(item)) {
            allActualFields.add(field);
          }
        }
      }

      // JSONにあるがテンプレートで使われていない配列要素内フィールド
      const unusedItemFields = [];
      for (const field of allActualFields) {
        if (!expectedItemFields.has(field)) {
          unusedItemFields.push(field);
        }
      }

      // テンプレートが期待しているがJSONにない配列要素内フィールド
      const missingItemFields = [];
      for (const field of expectedItemFields) {
        if (!allActualFields.has(field)) {
          missingItemFields.push(field);
        }
      }

      // 重要なフィールドが欠けていて、かつ未使用フィールドがある場合は警告
      const criticalItemFields = ['title', 'content', 'items', 'text', 'description', 'stepTitle', 'stepContent', 'stepNumber'];
      const criticalMissing = missingItemFields.filter(f => criticalItemFields.includes(f));

      if (criticalMissing.length > 0 && unusedItemFields.length > 0) {
        warnings.push({
          type: 'mismatch',
          message: `スライド${slideIndex + 1} (${templateName}): 配列「${arrayName}」の要素で、テンプレートは [${criticalMissing.join(', ')}] を期待していますが、JSONには [${unusedItemFields.join(', ')}] があります。フィールド名の不一致の可能性があります。`,
          expected: criticalMissing,
          actual: unusedItemFields
        });
      } else if (unusedItemFields.length > 0) {
        warnings.push({
          type: 'unused',
          message: `スライド${slideIndex + 1} (${templateName}): 配列「${arrayName}」内のJSONフィールド [${unusedItemFields.join(', ')}] はテンプレートで使用されていません`,
          fields: unusedItemFields
        });
      }
    }
  }

  // トップレベル: テンプレートで使われているがデータにないフィールド
  const missingFields = [];
  for (const field of templateInfo.topLevel) {
    if (!dataFields.has(field) && field !== 'this') {
      missingFields.push(field);
    }
  }

  // 特定の重要フィールドが欠けている場合のみ警告（空出力の原因になりやすい）
  const criticalMissing = missingFields.filter(f =>
    ['title', 'content', 'items', 'steps', 'text', 'description'].includes(f)
  );

  if (criticalMissing.length > 0 && unusedFields.length > 0) {
    warnings.push({
      type: 'mismatch',
      message: `スライド${slideIndex + 1} (${templateName}): テンプレートは [${criticalMissing.join(', ')}] を期待していますが、JSONには [${unusedFields.join(', ')}] があります。フィールド名の不一致の可能性があります。`,
      expected: criticalMissing,
      actual: unusedFields
    });
  }

  return warnings;
}

// テンプレートソースをキャッシュ
const templateCache = new Map();

function loadTemplate(templateName) {
  const templatePath = TEMPLATE_INDEX.get(templateName);
  if (!templatePath || !fs.existsSync(templatePath)) {
    console.error(`❌ テンプレートが見つかりません: ${templateName}`);
    return null;
  }
  const templateSrc = fs.readFileSync(templatePath, 'utf8');
  // キャッシュにソースを保存
  templateCache.set(templateName, templateSrc);
  return Handlebars.compile(templateSrc);
}

function generateSlide(slideConfig, slideIndex = 0) {
  const { type, data } = slideConfig;
  const template = loadTemplate(type);
  if (!template) {
    return { content: `<!-- ❌ Unknown template: ${type} -->`, warnings: [] };
  }

  // テンプレートとデータの不一致をチェック
  const templateSrc = templateCache.get(type);
  const warnings = templateSrc ? validateTemplateData(type, templateSrc, data, slideIndex) : [];

  return { content: template(data), warnings };
}

function generatePresentation(config) {
  const { meta, slides } = config;

  // フロントマター生成
  const frontmatter = `---
marp: true
theme: ${meta.theme || 'deskrex'}
size: ${meta.size || '16:9'}
paginate: ${meta.paginate !== false}
header: "${meta.header || ''}"
footer: "${meta.footer || '@deskrex.ai'}"
style: |
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---
`;

  // 各スライドを生成（skip: true のスライドは除外）
  const activeSlides = slides.filter(slide => slide.skip !== true);
  const skippedCount = slides.length - activeSlides.length;

  // 警告を収集
  const allWarnings = [];

  const slideContents = activeSlides.map((slide, index) => {
    const result = generateSlide(slide, index);
    allWarnings.push(...result.warnings);
    // 最初のスライド以外は区切り線を追加
    return index === 0 ? result.content : `---\n${result.content}`;
  });

  // 生成されたMarkdownを結合
  let markdown = frontmatter + slideContents.join('\n\n');

  // 連続する空行を1行にまとめる（3行以上の連続改行を2行に）
  markdown = markdown.replace(/\n{3,}/g, '\n\n');

  // HTMLコメントの前後の不要な空行を除去
  markdown = markdown.replace(/\n\s*\n(\s*<!--)/g, '\n$1');
  markdown = markdown.replace(/(-->)\s*\n\s*\n/g, '$1\n');

  // HTML要素内の空行を除去（</div>と<div>の間など）
  markdown = markdown.replace(/(<\/div>)\n\s*\n(\s*<)/g, '$1\n$2');
  markdown = markdown.replace(/(>)\n\s*\n(\s*<)/g, '$1\n$2');

  // スキップ情報とバリデーション警告をログ出力用に返す
  return {
    markdown: markdown,
    totalSlides: slides.length,
    activeSlides: activeSlides.length,
    skippedSlides: skippedCount,
    warnings: allWarnings
  };
}

function getTimestamp() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${yyyy}${mm}${dd}_${hh}${min}${ss}`;
}

// ===== フィルタリング機能 =====

/**
 * 範囲文字列をインデックス配列に展開
 * "0-5, 10, 15-20" → [0,1,2,3,4,5,10,15,16,17,18,19,20]
 */
function parseRange(rangeStr, maxIndex) {
  const indices = new Set();
  const parts = rangeStr.split(',').map(s => s.trim());

  for (const part of parts) {
    if (part.includes('-')) {
      const [start, end] = part.split('-').map(n => parseInt(n.trim(), 10));
      for (let i = start; i <= Math.min(end, maxIndex); i++) {
        if (i >= 0) indices.add(i);
      }
    } else {
      const idx = parseInt(part, 10);
      if (!isNaN(idx) && idx >= 0 && idx <= maxIndex) {
        indices.add(idx);
      }
    }
  }

  return Array.from(indices).sort((a, b) => a - b);
}

/**
 * injectファイルの設定に基づいてスライドをフィルタリング
 */
function applyInject(config, inject) {
  let result = { ...config };

  // metaの上書き（部分マージ）
  if (inject.meta) {
    result.meta = { ...config.meta, ...inject.meta };
  }

  // フィルタリング
  if (inject.filter) {
    const filter = inject.filter;
    const slides = config.slides;
    const maxIndex = slides.length - 1;

    let selectedIndices = null;

    // indices: 直接インデックス指定
    if (filter.indices && Array.isArray(filter.indices)) {
      selectedIndices = filter.indices.filter(i => i >= 0 && i <= maxIndex);
    }

    // range: 範囲文字列指定
    if (filter.range) {
      const rangeIndices = parseRange(filter.range, maxIndex);
      if (selectedIndices) {
        // indicesとrangeの両方がある場合は和集合
        selectedIndices = [...new Set([...selectedIndices, ...rangeIndices])];
      } else {
        selectedIndices = rangeIndices;
      }
    }

    // types: テンプレートタイプでフィルタ
    if (filter.types && Array.isArray(filter.types)) {
      const typeIndices = slides
        .map((slide, idx) => filter.types.includes(slide.type) ? idx : -1)
        .filter(idx => idx >= 0);

      if (selectedIndices) {
        // 他のフィルタとの積集合
        selectedIndices = selectedIndices.filter(idx => typeIndices.includes(idx));
      } else {
        selectedIndices = typeIndices;
      }
    }

    // tags: タグでフィルタ（スライドにtagsプロパティがある場合）
    if (filter.tags && Array.isArray(filter.tags)) {
      const tagIndices = slides
        .map((slide, idx) => {
          const slideTags = slide.tags || slide.data?.tags || [];
          return filter.tags.some(t => slideTags.includes(t)) ? idx : -1;
        })
        .filter(idx => idx >= 0);

      if (selectedIndices) {
        selectedIndices = selectedIndices.filter(idx => tagIndices.includes(idx));
      } else {
        selectedIndices = tagIndices;
      }
    }

    // exclude: 除外するインデックス
    if (filter.exclude) {
      const excludeIndices = filter.exclude.indices
        ? filter.exclude.indices
        : filter.exclude.range
          ? parseRange(filter.exclude.range, maxIndex)
          : [];

      if (selectedIndices) {
        selectedIndices = selectedIndices.filter(idx => !excludeIndices.includes(idx));
      } else {
        // 全体から除外
        selectedIndices = slides.map((_, idx) => idx).filter(idx => !excludeIndices.includes(idx));
      }
    }

    // フィルタ適用
    if (selectedIndices !== null) {
      selectedIndices.sort((a, b) => a - b);
      result.slides = selectedIndices.map(idx => slides[idx]);
    }
  }

  return result;
}

function main() {
  const args = process.argv.slice(2);
  const withTimestamp = args.includes('--timestamp');

  // --inject オプションの処理
  let injectPath = null;
  const injectIndex = args.indexOf('--inject');
  if (injectIndex !== -1 && args[injectIndex + 1]) {
    injectPath = args[injectIndex + 1];
  }

  // オプションを除外
  const filteredArgs = args.filter((arg, idx) => {
    if (arg === '--timestamp') return false;
    if (arg === '--inject') return false;
    if (idx > 0 && args[idx - 1] === '--inject') return false;
    return true;
  });

  if (filteredArgs.length < 1) {
    console.log('使用方法: node md_build.js <input.json> [output.md] [options]');
    console.log('');
    console.log('オプション:');
    console.log('  --timestamp        タイムスタンプ付きファイル名で出力');
    console.log('  --inject <file>    フィルタ/上書き設定JSONを適用');
    console.log('');
    console.log('例:');
    console.log('  node md_build.js slides.json');
    console.log('      → slides.marp.md を生成');
    console.log('');
    console.log('  node md_build.js slides.json --timestamp');
    console.log('      → slides_20251215_120000.md を生成');
    console.log('');
    console.log('  node md_build.js base.json --inject extract.json');
    console.log('      → base.jsonからextract.jsonの設定でフィルタして出力');
    console.log('');
    console.log('  node md_build.js base.json output.md --inject extract.json');
    console.log('      → output.mdに出力');
    console.log('');
    console.log('inject JSONの形式:');
    console.log('  {');
    console.log('    "meta": { "header": "カスタムヘッダー" },');
    console.log('    "filter": {');
    console.log('      "indices": [0, 1, 2, 10],      // インデックス指定');
    console.log('      "range": "0-5, 10-15",         // 範囲指定');
    console.log('      "types": ["title-cover"],      // テンプレートタイプ');
    console.log('      "tags": ["重要"],              // タグでフィルタ');
    console.log('      "exclude": { "indices": [3] }  // 除外');
    console.log('    }');
    console.log('  }');
    process.exit(1);
  }

  const inputPath = path.resolve(filteredArgs[0]);
  let outputPath;

  // inject使用時はinjectファイル名をベースにする
  const outputBase = injectPath
    ? path.basename(injectPath, '.json')
    : path.basename(inputPath, '.json');

  if (filteredArgs[1]) {
    // 出力先指定あり
    if (withTimestamp) {
      const ext = path.extname(filteredArgs[1]);
      const base = path.basename(filteredArgs[1], ext);
      const dir = path.dirname(path.resolve(filteredArgs[1]));
      outputPath = path.join(dir, `${base}_${getTimestamp()}${ext}`);
    } else {
      outputPath = path.resolve(filteredArgs[1]);
    }
  } else {
    // 出力先指定なし
    const dir = injectPath ? path.dirname(path.resolve(injectPath)) : path.dirname(inputPath);
    if (withTimestamp) {
      outputPath = path.join(dir, `${outputBase}_${getTimestamp()}.md`);
    } else {
      outputPath = path.join(dir, `${outputBase}.marp.md`);
    }
  }

  // JSON読み込み
  if (!fs.existsSync(inputPath)) {
    console.error(`❌ 入力ファイルが見つかりません: ${inputPath}`);
    process.exit(1);
  }

  let config = JSON.parse(fs.readFileSync(inputPath, 'utf8'));

  // inject適用
  if (injectPath) {
    const resolvedInjectPath = path.resolve(injectPath);
    if (!fs.existsSync(resolvedInjectPath)) {
      console.error(`❌ injectファイルが見つかりません: ${resolvedInjectPath}`);
      process.exit(1);
    }
    const inject = JSON.parse(fs.readFileSync(resolvedInjectPath, 'utf8'));
    const originalCount = config.slides.length;
    config = applyInject(config, inject);
    console.log(`📋 inject適用: ${originalCount}枚 → ${config.slides.length}枚`);
  }

  // Markdown生成
  const result = generatePresentation(config);

  // 出力ディレクトリ作成
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // ファイル出力
  fs.writeFileSync(outputPath, result.markdown, 'utf8');
  console.log(`✅ 生成完了: ${outputPath}`);
  console.log(`   スライド数: ${result.activeSlides}/${result.totalSlides}`);
  if (result.skippedSlides > 0) {
    console.log(`   ⏭️  スキップ: ${result.skippedSlides}枚`);
  }

  // バリデーションエラーを出力
  if (result.warnings && result.warnings.length > 0) {
    console.log('');
    console.error('❌ テンプレート/データ不一致エラー:');
    result.warnings.forEach(w => {
      console.error(`   ${w.message}`);
    });
    console.log('');
    console.log('💡 ヒント: JSONのフィールド名がテンプレートの期待するフィールド名と異なる可能性があります。');
    console.log('   テンプレートファイル (.hbs) を確認して、正しいフィールド名を使用してください。');
    process.exit(1);
  }
}

main();

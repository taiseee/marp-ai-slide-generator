#!/usr/bin/env node
/**
 * single-case-detailed-split-with-image テンプレートの case.description フィールドで
 * 句点（。）が複数ある場合に、最後以外の句点の後に </br></br> を挿入するスクリプト
 */

const fs = require('fs');
const path = require('path');

// 対象ディレクトリ
const targetDirs = [
  '/Users/itarutomy/Library/CloudStorage/GoogleDrive-deskresearchai@gmail.com/マイドライブ/00_共通/99_ソフトウェア/marp/projects/かんき出版/20251217_知的生産でAIを使いこなす全技法/02_第2章',
  '/Users/itarutomy/Library/CloudStorage/GoogleDrive-deskresearchai@gmail.com/マイドライブ/00_共通/99_ソフトウェア/marp/projects/かんき出版/20251217_知的生産でAIを使いこなす全技法/03_第3章',
  '/Users/itarutomy/Library/CloudStorage/GoogleDrive-deskresearchai@gmail.com/マイドライブ/00_共通/99_ソフトウェア/marp/projects/かんき出版/20251217_知的生産でAIを使いこなす全技法/04_第4章',
  '/Users/itarutomy/Library/CloudStorage/GoogleDrive-deskresearchai@gmail.com/マイドライブ/00_共通/99_ソフトウェア/marp/projects/かんき出版/20251217_知的生産でAIを使いこなす全技法/05_第5章',
  '/Users/itarutomy/Library/CloudStorage/GoogleDrive-deskresearchai@gmail.com/マイドライブ/00_共通/99_ソフトウェア/marp/projects/かんき出版/20251217_知的生産でAIを使いこなす全技法/06_第6章'
];

/**
 * 句点で区切り、最後以外の句点の後に </br></br> を挿入
 */
function addBreaksAfterPeriods(text) {
  // 既に </br></br> や <br><br> が入っている場合はスキップ
  if (text.includes('</br></br>') || text.includes('<br><br>')) {
    return { text, modified: false };
  }

  // 句点（。）で分割（句点を含めて保持）
  const parts = text.split(/(?<=。)/);

  // 句点が1つ以下の場合はスキップ
  const periodCount = (text.match(/。/g) || []).length;
  if (periodCount <= 1) {
    return { text, modified: false };
  }

  // 最後以外の句点の後に </br></br> を挿入
  let result = '';
  for (let i = 0; i < parts.length; i++) {
    result += parts[i];
    // 最後のパートでなく、現在のパートが句点で終わっている場合
    if (i < parts.length - 1 && parts[i].endsWith('。')) {
      result += '</br></br>';
    }
  }

  return { text: result, modified: true };
}

/**
 * JSONファイルを処理
 */
function processJsonFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  let json;

  try {
    json = JSON.parse(content);
  } catch (e) {
    console.error(`❌ JSONパースエラー: ${filePath}`);
    return { modified: false, changes: [] };
  }

  let modified = false;
  const changes = [];

  if (!json.slides || !Array.isArray(json.slides)) {
    return { modified: false, changes: [] };
  }

  for (const slide of json.slides) {
    if (slide.type === 'single-case-detailed-split-with-image' && slide.data?.case?.description) {
      const original = slide.data.case.description;
      const result = addBreaksAfterPeriods(original);

      if (result.modified) {
        slide.data.case.description = result.text;
        modified = true;
        changes.push({
          title: slide.data.title || '(タイトルなし)',
          before: original,
          after: result.text
        });
      }
    }
  }

  if (modified) {
    fs.writeFileSync(filePath, JSON.stringify(json, null, 2) + '\n', 'utf8');
  }

  return { modified, changes };
}

// メイン処理
console.log('📝 single-case-detailed-split-with-image の description に改行を追加中...\n');

let totalModified = 0;
let totalChanges = 0;

for (const dir of targetDirs) {
  if (!fs.existsSync(dir)) {
    console.log(`⚠️  ディレクトリが見つかりません: ${dir}`);
    continue;
  }

  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));

  for (const file of files) {
    const filePath = path.join(dir, file);
    const result = processJsonFile(filePath);

    if (result.modified) {
      totalModified++;
      totalChanges += result.changes.length;
      console.log(`✅ ${file}`);
      for (const change of result.changes) {
        console.log(`   📍 ${change.title}`);
        console.log(`      前: ${change.before.substring(0, 60)}...`);
        console.log(`      後: ${change.after.substring(0, 60)}...`);
      }
    }
  }
}

console.log(`\n✨ 完了: ${totalModified}ファイル、${totalChanges}箇所を修正しました`);

#!/usr/bin/env node
/**
 * JSON結合スクリプト（汎用版）
 *
 * 使い方:
 *   node merge-json.js <project-dir>                        # part_XX_*.json を統合
 *   node merge-json.js <project-dir> --build                # 統合 + Marpビルドまで実行
 *   node merge-json.js <project-dir> --output <name>        # 出力ファイル名を指定
 *
 * マージ対象: part_00_*.json, part_01_*.json, ... の形式のファイル
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const GENERATOR_PATH = path.join(__dirname, 'md_build.js');

// マージ対象のパターン: part_XX_ で始まるJSON
const PART_PATTERN = /^part_(\d+)_.*\.json$/;

/**
 * ディレクトリ内のpart_XX_*.jsonファイルを検出してソート
 */
function getPartJsonFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir)
    .filter(f => PART_PATTERN.test(f))
    .sort((a, b) => {
      const numA = parseInt(a.match(PART_PATTERN)[1]);
      const numB = parseInt(b.match(PART_PATTERN)[1]);
      return numA - numB;
    });

  return files.map(f => path.join(dir, f));
}

/**
 * 複数のJSONファイルを結合
 */
function mergeJsonFiles(jsonFiles) {
  const allSlides = [];
  let meta = null;

  for (const file of jsonFiles) {
    const content = JSON.parse(fs.readFileSync(file, 'utf-8'));
    if (!meta) {
      meta = content.meta;
    }
    if (content.slides && Array.isArray(content.slides)) {
      allSlides.push(...content.slides);
    }
  }

  return { meta, slides: allSlides };
}

/**
 * プロジェクト内のpart_XX_*.jsonを統合
 */
function mergeProject(projectDir, outputName = null) {
  const partFiles = getPartJsonFiles(projectDir);

  if (partFiles.length === 0) {
    console.log(`⚠️  part_XX_*.json ファイルが見つかりません`);
    console.log(`   ディレクトリ: ${projectDir}`);
    console.log(`   期待する形式: part_00_はじめに.json, part_01_本編.json, ...`);
    return null;
  }

  // ファイル一覧を表示
  for (const file of partFiles) {
    console.log(`📄 ${path.basename(file)}`);
  }

  const merged = mergeJsonFiles(partFiles);

  // 出力ファイル名の決定
  let finalOutputName;
  if (outputName) {
    finalOutputName = outputName.replace('.json', '');
  } else {
    finalOutputName = path.basename(projectDir);
  }

  const outputPath = path.join(projectDir, `${finalOutputName}.json`);

  fs.writeFileSync(outputPath, JSON.stringify(merged, null, 2));
  console.log(`\n✅ 統合完了: ${partFiles.length}ファイル → ${merged.slides.length}スライド`);
  console.log(`   出力: ${path.basename(outputPath)}`);

  return outputPath;
}

/**
 * Marpビルドを実行
 */
function buildMarp(jsonPath) {
  const cmd = `node "${GENERATOR_PATH}" "${jsonPath}"`;
  try {
    execSync(cmd, { stdio: 'inherit' });
    return true;
  } catch (e) {
    console.error(`❌ ビルドエラー: ${jsonPath}`);
    return false;
  }
}

// メイン処理
const args = process.argv.slice(2);
const isBuild = args.includes('--build');

// --output オプションの解析
let outputName = null;
const outputIndex = args.indexOf('--output');
if (outputIndex !== -1 && args[outputIndex + 1]) {
  outputName = args[outputIndex + 1];
}

// ターゲットディレクトリの取得
const targetArg = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--output');

if (!targetArg) {
  console.log(`
JSON結合スクリプト（汎用版）

使い方:
  node merge-json.js <project-dir>                        # part_XX_*.json を統合
  node merge-json.js <project-dir> --build                # 統合 + Marpビルドまで実行
  node merge-json.js <project-dir> --output <name>        # 出力ファイル名を指定

マージ対象:
  part_00_*.json, part_01_*.json, part_02_*.json, ...
  （数字順にソートされて結合されます）

例:
  node merge-json.js ./projects/my-presentation --build
  node merge-json.js ./projects/my-presentation --output slides --build
  `);
  process.exit(0);
}

// 絶対パスに変換
const targetDir = path.resolve(targetArg);

if (!fs.existsSync(targetDir)) {
  console.error(`❌ ディレクトリが見つかりません: ${targetArg}`);
  process.exit(1);
}

const mergedPath = mergeProject(targetDir, outputName);
if (isBuild && mergedPath) {
  console.log('\n🔨 Marpビルド実行中...');
  buildMarp(mergedPath);
}

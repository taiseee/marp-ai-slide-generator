---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  アイコンラベルパイプライン

  アイコン+ラベル付きの入力→集約→処理→出力フロー図。
  データパイプライン、機械学習ワークフロー、ETL処理などの概念説明に最適。

  JSON構造の例:
  {
    "type": "icon-label-pipeline",
    "data": {
      "title": "複数データソースから統合処理を行うパイプライン",
      "inputLabel": "インプット",
      "inputs": [
        { "icon": "file-csv" },
        { "icon": "database" },
        { "icon": "cloud" }
      ],
      "aggregateIcon": "layer-group",
      "aggregateTitle": "データ統合",
      "aggregateSubtitle": "前処理・正規化",
      "processIcon": "gear",
      "processBgColor": "blue",
      "processTitle": "処理エンジン",
      "processSubtitle": "変換・分析",
      "outputs": [
        { "icon": "chart-line" },
        { "icon": "file-export" },
        { "icon": "bell" }
      ],
      "outputLabel": "アウトプット",
      "caption": "複数のデータソースを統合し、処理エンジンで変換・分析を行い、様々な形式で出力する。"
    }
  }
-->

<div class="flex flex-col gap-2">
  <div>
    <h2 class="text-2xl font-bold text-gray-800">複数データソースから統合処理を行うパイプライン</h2>
  </div>
  <!-- 11分割グリッド: 入力(2) 矢印(1) 集約(2) 矢印(1) 処理(2) 矢印(1) 出力(2) -->
  <div class="grid grid-cols-11 items-center gap-2">
    <!-- 入力ソース: 2/11 -->
    <div class="col-span-2 flex flex-col items-center">
      <div class="flex flex-col gap-2 justify-center items-center">
        <div class="w-8 h-8 rounded bg-gray-100 border border-gray-300 flex items-center justify-center">
          <i class="fa-solid fa-file-csv text-lg text-gray-600"></i>
        </div>
        <div class="w-8 h-8 rounded bg-gray-100 border border-gray-300 flex items-center justify-center">
          <i class="fa-solid fa-database text-lg text-gray-600"></i>
        </div>
        <div class="w-8 h-8 rounded bg-gray-100 border border-gray-300 flex items-center justify-center">
          <i class="fa-solid fa-cloud text-lg text-gray-600"></i>
        </div>
      </div>
      <span class="text-sm text-gray-600 font-semibold mt-2 text-center">インプット</span>
    </div>
    <!-- 矢印: 1/11 -->
    <div class="col-span-1 flex justify-center">
      <i class="fa-solid fa-arrow-right text-3xl text-blue-500"></i>
    </div>
    <!-- 集約: 2/11 -->
    <div class="col-span-2 flex flex-col items-center">
      <div class="w-20 h-20 rounded-lg bg-gray-200 border-2 border-gray-400 flex items-center justify-center">
        <i class="fa-solid fa-layer-group text-3xl text-gray-600"></i>
      </div>
      <span class="text-sm text-gray-700 font-semibold mt-2 text-center">データ統合</span>
      <span class="text-xs text-gray-500 text-center">前処理・正規化</span>
    </div>
    <!-- 矢印: 1/11 -->
    <div class="col-span-1 flex justify-center">
      <i class="fa-solid fa-arrow-right text-3xl text-blue-500"></i>
    </div>
    <!-- 中央処理: 2/11 -->
    <div class="col-span-2 flex flex-col items-center">
      <div class="w-28 h-28 rounded-full bg-blue-900 border-4 border-blue-500 flex items-center justify-center">
        <i class="fa-solid fa-gear text-5xl text-blue-300"></i>
      </div>
      <span class="text-base text-gray-800 font-bold mt-2 text-center">処理エンジン</span>
      <span class="text-xs text-gray-500 text-center">変換・分析</span>
    </div>
    <!-- 矢印: 1/11 -->
    <div class="col-span-1 flex justify-center">
      <i class="fa-solid fa-arrow-right text-3xl text-blue-500"></i>
    </div>
    <!-- 出力: 2/11 -->
    <div class="col-span-2 flex flex-col items-center">
      <div class="flex flex-col gap-2 justify-center items-center">
        <div class="w-8 h-8 rounded bg-green-100 border border-green-300 flex items-center justify-center">
          <i class="fa-solid fa-chart-line text-lg text-green-600"></i>
        </div>
        <div class="w-8 h-8 rounded bg-green-100 border border-green-300 flex items-center justify-center">
          <i class="fa-solid fa-file-export text-lg text-green-600"></i>
        </div>
        <div class="w-8 h-8 rounded bg-green-100 border border-green-300 flex items-center justify-center">
          <i class="fa-solid fa-bell text-lg text-green-600"></i>
        </div>
      </div>
      <span class="text-sm text-gray-600 font-semibold mt-2 text-center">アウトプット</span>
    </div>
  </div>
  <p class="text-lg text-gray-600 text-center mt-4">複数のデータソースを統合し、処理エンジンで変換・分析を行い、様々な形式で出力する。</p>
</div>

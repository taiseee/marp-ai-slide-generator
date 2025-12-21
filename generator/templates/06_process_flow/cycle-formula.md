---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: ""
footer: "@deskrex.ai"
---

<!--
  サイクル + 数式スライド
  4フェーズのサイクル図と数式を組み合わせて表現

  JSON構造の例:
  {
    "type": "cycle-formula",
    "data": {
      "title": "サイクルの高速化",
      "description": "説明文",
      "formula": {
        "result": "成果",
        "factor1": "要素A",
        "factor1Color": "blue",
        "factor2": "要素B",
        "factor2Color": "green"
      },
      "phases": {
        "topLeft": { "icon": "lightbulb", "label": "フェーズ1", "description": "説明" },
        "topRight": { "icon": "rocket", "label": "フェーズ2", "description": "説明" },
        "bottomLeft": { "icon": "arrows-rotate", "label": "フェーズ4", "description": "説明" },
        "bottomRight": { "icon": "chart-line", "label": "フェーズ3", "description": "説明" }
      },
      "conclusion": "結論メッセージ"
    }
  }
-->

<div class="flex flex-col gap-4">
  <!-- タイトル -->
  <div>
    <h2 class="text-2xl font-bold text-gray-800">サイクルの高速化</h2>
    <p class="text-base text-gray-600">数式とサイクル図を組み合わせた表現</p>
  </div>
  <!-- 数式 -->
  <div class="flex items-center justify-center gap-3">
    <div class="bg-gray-100 border border-gray-300 rounded-full px-4 py-2">
      <span class="text-sm font-bold text-gray-800">成果</span>
    </div>
    <span class="text-lg text-gray-400">=</span>
    <div class="bg-blue-100 border border-blue-300 rounded-full px-4 py-2">
      <span class="text-sm font-bold text-blue-600">要素A</span>
    </div>
    <span class="text-lg text-gray-400">×</span>
    <div class="bg-green-100 border border-green-300 rounded-full px-4 py-2">
      <span class="text-sm font-bold text-green-600">要素B</span>
    </div>
  </div>
  <!-- サイクル図（3行構成） -->
  <div class="flex flex-col items-center gap-3">
    <!-- 上段 -->
    <div class="flex items-center justify-center gap-4">
      <div class="bg-white border-2 border-gray-800 rounded-lg px-4 py-2 flex items-center gap-2">
        <span class="text-sm font-bold text-gray-800"><i class="fa-solid fa-lightbulb mr-1"></i>フェーズ1</span>
        <span class="text-2xs text-gray-600">説明文</span>
      </div>
      <i class="fa-solid fa-arrow-right text-gray-400 text-base"></i>
      <div class="bg-white border-2 border-gray-800 rounded-lg px-4 py-2 flex items-center gap-2">
        <span class="text-sm font-bold text-gray-800"><i class="fa-solid fa-rocket mr-1"></i>フェーズ2</span>
        <span class="text-2xs text-gray-600">説明文</span>
      </div>
    </div>
    <!-- 中段: ↑ ↓ -->
    <div class="flex items-center justify-center">
      <i class="fa-solid fa-arrow-up text-gray-400 text-base mr-12"></i>
      <i class="fa-solid fa-arrow-down text-gray-400 text-base ml-12"></i>
    </div>
    <!-- 下段 -->
    <div class="flex items-center justify-center gap-4">
      <div class="bg-white border-2 border-gray-800 rounded-lg px-4 py-2 flex items-center gap-2">
        <span class="text-sm font-bold text-gray-800"><i class="fa-solid fa-arrows-rotate mr-1"></i>フェーズ4</span>
        <span class="text-2xs text-gray-600">説明文</span>
      </div>
      <i class="fa-solid fa-arrow-left text-gray-400 text-base"></i>
      <div class="bg-white border-2 border-gray-800 rounded-lg px-4 py-2 flex items-center gap-2">
        <span class="text-sm font-bold text-gray-800"><i class="fa-solid fa-chart-line mr-1"></i>フェーズ3</span>
        <span class="text-2xs text-gray-600">説明文</span>
      </div>
    </div>
  </div>
  <!-- 結論メッセージ -->
  <div class="text-center">
    <p class="text-lg font-bold">各フェーズの学習が次のサイクルの質を上げる</p>
  </div>
</div>

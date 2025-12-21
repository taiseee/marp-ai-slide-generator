---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  3ノード循環フロー図
  3つのノードが三角形に配置され、矢印で循環を表現するスライド

  JSON構造の例:
  {
    "type": "three-node-cycle-flow",
    "data": {
      "title": "循環フローのタイトル",
      "description": "この3つの要素は循環的に関連している。",
      "nodes": [
        {
          "number": "1",
          "title": "ノード1",
          "subtitle": "(Node 1)",
          "position": "top"
        },
        {
          "number": "2",
          "title": "ノード2",
          "subtitle": "(Node 2)",
          "position": "right"
        },
        {
          "number": "3",
          "title": "ノード3",
          "subtitle": "(Node 3)",
          "position": "left"
        }
      ],
      "edges": [
        { "from": "top", "to": "right", "label": "エッジ1の説明", "dimension": "軸A" },
        { "from": "right", "to": "left", "label": "エッジ2の説明", "dimension": "軸B" },
        { "from": "left", "to": "top", "label": "エッジ3の説明", "dimension": "軸C" }
      ],
      "insight": {
        "label": "Key Insight:",
        "text": "このフローにおける重要な洞察やポイントをここに記載します。"
      }
    }
  }
-->

<div class="flex flex-col gap-3">
  <div>
    <h2 class="text-2xl font-bold text-gray-800">循環フローのタイトル</h2>
    <p class="text-base text-gray-600">この3つの要素は循環的に関連している。</p>
  </div>
  <div class="flex-1 flex flex-col items-center">
    <!-- Top Node -->
    <div class="flex flex-col items-center mb-2">
      <div class="w-36 h-14 rounded-full border-2 border-gray-700 bg-white flex flex-col items-center justify-center">
        <span class="text-sm font-bold text-gray-800">① ノード1</span>
        <span class="text-2xs text-gray-600">(Node 1)</span>
      </div>
    </div>
    <!-- Middle Row: Left Edge + Center Icon + Right Edge -->
    <div class="flex items-center justify-center gap-4 w-full">
      <!-- Left Edge Label -->
      <div class="text-2xs text-gray-700 text-center w-48">
        <i class="fa-solid fa-arrow-up text-gray-500 mb-1"></i>
        <div>エッジ3の説明</div>
        <div class="text-gray-500">[Dimension: 軸C]</div>
      </div>
      <!-- Center cycle arrows icon -->
      <div class="flex items-center justify-center">
        <i class="fa-solid fa-arrows-rotate text-5xl text-gray-300"></i>
      </div>
      <!-- Right Edge Label -->
      <div class="text-2xs text-gray-700 text-center w-48">
        <div>エッジ1の説明</div>
        <div class="text-gray-500">[Dimension: 軸A]</div>
        <i class="fa-solid fa-arrow-down text-gray-500 mt-1"></i>
      </div>
    </div>
    <!-- Bottom Row: Two Nodes with Edge Between -->
    <div class="flex items-end justify-center gap-8 mt-2">
      <!-- Left Node -->
      <div class="flex flex-col items-center">
        <div class="w-36 h-14 rounded-full border-2 border-gray-700 bg-white flex flex-col items-center justify-center">
          <span class="text-sm font-bold text-gray-800">③ ノード3</span>
          <span class="text-2xs text-gray-600">(Node 3)</span>
        </div>
      </div>
      <!-- Bottom Edge Label -->
      <div class="text-2xs text-gray-700 text-center w-52 mb-4">
        <i class="fa-solid fa-arrow-left text-gray-500 mb-1"></i>
        <div>エッジ2の説明</div>
        <div class="text-gray-500">[Dimension: 軸B]</div>
      </div>
      <!-- Right Node -->
      <div class="flex flex-col items-center">
        <div class="w-36 h-14 rounded-full border-2 border-gray-700 bg-white flex flex-col items-center justify-center">
          <span class="text-sm font-bold text-gray-800">② ノード2</span>
          <span class="text-2xs text-gray-600">(Node 2)</span>
        </div>
      </div>
    </div>
  </div>
  <p class="text-lg font-bold text-gray-800 text-center">このフローにおける重要な洞察やポイントをここに記載します。</p>
</div>

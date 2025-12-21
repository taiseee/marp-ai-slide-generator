---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "Header Text"
footer: "@deskrex.ai"
---

<!--
  Categorized Image Grid - カテゴリ別画像グリッド

  カテゴリごとに画像やロゴを整理して表示するレイアウト。
  技術スタック、パートナー企業、ツール一覧などに最適。
  行ごとに列数を変えられるため、柔軟なレイアウトが可能。

  JSON構造の例:
  {
    "type": "categorized-image-grid",
    "data": {
      "title": "タイトル",
      "subtitle": "サブタイトル（任意）",
      "imageColumns": 3,
      "rows": [
        {
          "columns": 3,
          "categories": [
            {
              "name": "カテゴリ名",
              "images": [
                { "src": "path/to/image.png", "alt": "Alt Text" },
                { "alt": "Text Only" }
              ]
            }
          ]
        }
      ]
    }
  }

  パラメータ:
  - imageColumns: 各セグメント内の画像列数 (default: 3)
  - rows[].columns: その行のセグメント列数 (default: 3)
  - rows[].categories[].images[].src: 画像パス（省略時はaltテキストを表示）
-->

<!-- パターン1: 1行目3列、2行目2列 -->
<div>
  <h2 class="text-2xl font-bold text-gray-800">Section Title</h2>
  <p class="text-sm text-gray-600 mt-1">Description text goes here</p>
</div>
<div class="flex flex-col gap-3 mt-4">
  <div class="grid grid-cols-3 gap-3">
    <div>
      <p class="text-2xs font-semibold text-gray-500 mb-1">Category A</p>
      <div class="grid grid-cols-3 gap-1">
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 1</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 2</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 3</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 4</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 5</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 6</span>
        </div>
      </div>
    </div>
    <div>
      <p class="text-2xs font-semibold text-gray-500 mb-1">Category B</p>
      <div class="grid grid-cols-3 gap-1">
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 1</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 2</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 3</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 4</span>
        </div>
      </div>
    </div>
    <div>
      <p class="text-2xs font-semibold text-gray-500 mb-1">Category C</p>
      <div class="grid grid-cols-3 gap-1">
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 1</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 2</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 3</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 4</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 5</span>
        </div>
      </div>
    </div>
  </div>
  <div class="grid grid-cols-2 gap-3">
    <div>
      <p class="text-2xs font-semibold text-gray-500 mb-1">Category D</p>
      <div class="grid grid-cols-3 gap-1">
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 1</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 2</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 3</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 4</span>
        </div>
      </div>
    </div>
    <div>
      <p class="text-2xs font-semibold text-gray-500 mb-1">Category E</p>
      <div class="grid grid-cols-3 gap-1">
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 1</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 2</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 3</span>
        </div>
        <div class="flex items-center justify-center p-1 bg-white rounded border border-gray-100 shadow-sm h-8">
          <span class="text-3xs font-medium text-gray-600 text-center leading-tight">Item 4</span>
        </div>
      </div>
    </div>
  </div>
</div>

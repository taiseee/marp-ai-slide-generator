---
marp: true
theme: deskrex
size: 16:9
paginate: true
footer: "@deskrex.ai"
---

<!--
  3カラム×複数レベルカード
  アイコン付きヘッダーの3列で、各列に複数レベルを表示

  JSON構造の例:
  {
    "type": "three-column-level-cards",
    "data": {
      "title": "タイトル",
      "description": "説明文",
      "columns": [
        {
          "icon": "briefcase",
          "iconColor": "blue",
          "title": "カラム1",
          "levels": [
            { "label": "レベル1", "items": ["項目A", "項目B"] },
            { "label": "レベル2", "items": ["項目C", "項目D"] },
            { "label": "レベル3", "items": ["項目E", "項目F"] }
          ]
        },
        {
          "icon": "flask",
          "iconColor": "green",
          "title": "カラム2",
          "levels": [...]
        },
        {
          "icon": "building",
          "iconColor": "gray",
          "title": "カラム3",
          "levels": [...]
        }
      ]
    }
  }
-->

<div class="flex flex-col gap-3">
  <div>
    <h2 class="text-2xl font-bold text-gray-800">3カラム×複数レベルカード</h2>
    <p class="text-sm text-gray-600">レベル1 → レベル2 → レベル3へ段階的に活用</p>
  </div>
  <div class="grid grid-cols-3 gap-4">
    <!-- カラム1 -->
    <div class="flex flex-col">
      <div class="flex items-center gap-2 mb-2">
        <div class="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-300 flex items-center justify-center">
          <i class="fa-solid fa-briefcase text-lg text-blue-600"></i>
        </div>
        <div class="text-sm font-bold text-gray-800">カラム1</div>
      </div>
      <div class="flex flex-col gap-2">
        <div class="bg-blue-50 border-l-4 border-blue-400 p-2 rounded-r">
          <div class="text-2xs font-bold text-blue-700 mb-1">レベル3</div>
          <div class="text-3xs text-gray-700">• カラム1×レベル3の項目A</div>
          <div class="text-3xs text-gray-700">• カラム1×レベル3の項目B</div>
        </div>
        <div class="bg-gray-50 border-l-4 border-gray-300 p-2 rounded-r">
          <div class="text-2xs font-bold text-gray-700 mb-1">レベル2</div>
          <div class="text-3xs text-gray-700">• カラム1×レベル2の項目A</div>
          <div class="text-3xs text-gray-700">• カラム1×レベル2の項目B</div>
        </div>
        <div class="bg-gray-50 border-l-4 border-gray-200 p-2 rounded-r">
          <div class="text-2xs font-bold text-gray-600 mb-1">レベル1</div>
          <div class="text-3xs text-gray-700">• カラム1×レベル1の項目A</div>
          <div class="text-3xs text-gray-700">• カラム1×レベル1の項目B</div>
        </div>
      </div>
    </div>
    <!-- カラム2 -->
    <div class="flex flex-col">
      <div class="flex items-center gap-2 mb-2">
        <div class="w-10 h-10 rounded-full bg-green-100 border-2 border-green-300 flex items-center justify-center">
          <i class="fa-solid fa-flask text-lg text-green-600"></i>
        </div>
        <div class="text-sm font-bold text-gray-800">カラム2</div>
      </div>
      <div class="flex flex-col gap-2">
        <div class="bg-green-50 border-l-4 border-green-400 p-2 rounded-r">
          <div class="text-2xs font-bold text-green-700 mb-1">レベル3</div>
          <div class="text-3xs text-gray-700">• カラム2×レベル3の項目A</div>
          <div class="text-3xs text-gray-700">• カラム2×レベル3の項目B</div>
        </div>
        <div class="bg-gray-50 border-l-4 border-gray-300 p-2 rounded-r">
          <div class="text-2xs font-bold text-gray-700 mb-1">レベル2</div>
          <div class="text-3xs text-gray-700">• カラム2×レベル2の項目A</div>
          <div class="text-3xs text-gray-700">• カラム2×レベル2の項目B</div>
        </div>
        <div class="bg-gray-50 border-l-4 border-gray-200 p-2 rounded-r">
          <div class="text-2xs font-bold text-gray-600 mb-1">レベル1</div>
          <div class="text-3xs text-gray-700">• カラム2×レベル1の項目A</div>
          <div class="text-3xs text-gray-700">• カラム2×レベル1の項目B</div>
        </div>
      </div>
    </div>
    <!-- カラム3 -->
    <div class="flex flex-col">
      <div class="flex items-center gap-2 mb-2">
        <div class="w-10 h-10 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center">
          <i class="fa-solid fa-building text-lg text-gray-600"></i>
        </div>
        <div class="text-sm font-bold text-gray-800">カラム3</div>
      </div>
      <div class="flex flex-col gap-2">
        <div class="bg-orange-50 border-l-4 border-orange-400 p-2 rounded-r">
          <div class="text-2xs font-bold text-orange-700 mb-1">レベル3</div>
          <div class="text-3xs text-gray-700">• カラム3×レベル3の項目A</div>
          <div class="text-3xs text-gray-700">• カラム3×レベル3の項目B</div>
        </div>
        <div class="bg-gray-50 border-l-4 border-gray-300 p-2 rounded-r">
          <div class="text-2xs font-bold text-gray-700 mb-1">レベル2</div>
          <div class="text-3xs text-gray-700">• カラム3×レベル2の項目A</div>
          <div class="text-3xs text-gray-700">• カラム3×レベル2の項目B</div>
        </div>
        <div class="bg-gray-50 border-l-4 border-gray-200 p-2 rounded-r">
          <div class="text-2xs font-bold text-gray-600 mb-1">レベル1</div>
          <div class="text-3xs text-gray-700">• カラム3×レベル1の項目A</div>
          <div class="text-3xs text-gray-700">• カラム3×レベル1の項目B</div>
        </div>
      </div>
    </div>
  </div>
</div>

---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  3列統計情報スライド（計算式スタイル）
  数式形式で数値を表示（例：時価総額 = PSR × 売上）

  JSON構造の例:
  {
    "type": "three-stat-columns-formula",
    "data": {
      "headerIcon": "unicorn",
      "headerLabel": "時価総額",
      "formula": {
        "result": {
          "label": "時価総額",
          "value": "1,500",
          "unit": "億円"
        },
        "factor1": {
          "label": "PSR",
          "value": "30",
          "unit": "倍"
        },
        "factor2": {
          "label": "売上",
          "value": "50",
          "unit": "億円"
        }
      },
      "subItems": [
        { "flag": "jp", "label": "5億円 × 3件" },
        { "flag": "us", "label": "10Mドル × 2件" }
      ],
      "bottomMessage": "工場を5件建てればユニコーン",
      "highlightValue": "5件"
    }
  }
-->

<div class="h-full">
  <div class="flex items-center justify-center gap-4 mb-6">
    <i class="fa-solid fa-chart-line text-purple-500 text-2xl"></i>
    <span class="text-gray-600">目標指標</span>
  </div>
  <div class="flex items-center justify-center gap-4">
    <div class="text-center">
      <div class="border-b-2 border-blue-500 pb-1 mb-1">
        <span class="text-sm text-gray-500">目標値</span>
      </div>
      <p class="text-5xl font-bold text-gray-800">X,XXX<span class="text-xl text-blue-500">億円</span></p>
    </div>
    <span class="text-4xl text-gray-400">=</span>
    <div class="text-center">
      <div class="border-b-2 border-blue-500 pb-1 mb-1">
        <span class="text-sm text-gray-500">係数A</span>
      </div>
      <p class="text-5xl font-bold text-blue-500">XX<span class="text-xl">倍</span></p>
    </div>
    <span class="text-4xl text-gray-400">×</span>
    <div class="text-center">
      <div class="border-b-2 border-blue-500 pb-1 mb-1">
        <span class="text-sm text-gray-500">係数B</span>
      </div>
      <p class="text-5xl font-bold text-blue-500">XX<span class="text-xl">億円</span></p>
    </div>
  </div>
  <!-- サブ情報 -->
  <div class="flex justify-center gap-8 mt-8">
    <div class="flex items-center gap-2">
      <div class="w-8 h-6 bg-red-100 rounded flex items-center justify-center">
        <div class="w-4 h-4 bg-red-500 rounded-full"></div>
      </div>
      <span class="text-sm text-gray-600">X億円 × X件</span>
    </div>
    <span class="text-gray-400">+</span>
    <div class="flex items-center gap-2">
      <div class="w-8 h-6 bg-blue-100 rounded flex items-center justify-center">
        <span class="text-xs">🇺🇸</span>
      </div>
      <span class="text-sm text-gray-600">XMドル × X件</span>
    </div>
  </div>
  <!-- ボトムメッセージ -->
  <div class="flex items-center justify-center mt-6">
    <i class="fa-solid fa-caret-right text-blue-500 text-xl mr-2"></i>
    <p class="text-xl text-gray-800">目標を<span class="text-blue-500 font-bold">X件</span>達成すれば目標値到達</p>
  </div>
</div>

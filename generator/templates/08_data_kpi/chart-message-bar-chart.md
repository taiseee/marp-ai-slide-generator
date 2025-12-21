---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: ""
footer: ""
---

<!--
  棒グラフ + キーメッセージ
  年次推移の棒グラフとキーメッセージを組み合わせた市場規模スライド

  JSON構造の例:
  {
    "type": "chart-message-bar-chart",
    "data": {
      "chartTitle": "世界のtoC-EC市場規模（兆USドル）",
      "chartUnit": "[兆USドル]",
      "yAxisLabels": [7, 6, 5, 4, 3, 2, 1, 0],
      "bars": [
        { "label": "2019", "value": 3.3, "heightClass": "h-9/20" },
        { "label": "2020", "value": 4.2, "heightClass": "h-12/20" },
        { "label": "2021", "value": 5.0, "heightClass": "h-14/20" },
        { "label": "2022", "value": 5.4, "heightClass": "h-15/20" },
        { "label": "2023", "value": 5.9, "heightClass": "h-17/20" },
        { "label": "2024", "value": 6.4, "heightClass": "h-18/20" }
      ],
      "keyMessage": {
        "prefix": "EC配送",
        "main": "市場規模は 年",
        "highlight": "20%",
        "suffix": "成長"
      },
      "source": "経済産業省・令和4年度「電子商取引に関する市場調査」"
    }
  }

  heightClassの指定:
  - h-1/20 (5%) 〜 h-20/20 (100%) で5%刻み
  - 例: 47%の場合は h-9/20 (45%) または h-10/20 (50%) に丸める
-->

<div class="h-full flex flex-col bg-white">
  <!-- グラフエリア -->
  <div class="flex-1">
    <p class="text-gray-600 text-sm mb-2">[単位] 市場規模推移</p>
    <!-- Y軸とバー -->
    <div class="flex h-4/5">
      <!-- Y軸ラベル -->
      <div class="flex flex-col justify-between text-gray-500 text-xs pr-2 py-2">
        <span>7</span>
        <span>6</span>
        <span>5</span>
        <span>4</span>
        <span>3</span>
        <span>2</span>
        <span>1</span>
        <span>0</span>
      </div>
      <!-- バーチャート -->
      <div class="flex-1 flex items-end justify-around gap-2 border-l border-b border-gray-300 px-4 pb-6 relative">
        <div class="flex flex-col items-center h-full justify-end">
          <span class="text-blue-600 text-sm mb-1">X.X</span>
          <div class="w-12 bg-blue-500 rounded-t h-9/20"></div>
          <span class="text-white text-xs absolute bottom-1">年1</span>
        </div>
        <div class="flex flex-col items-center h-full justify-end">
          <span class="text-blue-600 text-sm mb-1">X.X</span>
          <div class="w-12 bg-blue-500 rounded-t h-12/20"></div>
          <span class="text-white text-xs absolute bottom-1">年2</span>
        </div>
        <div class="flex flex-col items-center h-full justify-end">
          <span class="text-blue-600 text-sm mb-1">X.X</span>
          <div class="w-12 bg-blue-500 rounded-t h-14/20"></div>
          <span class="text-white text-xs absolute bottom-1">年3</span>
        </div>
        <div class="flex flex-col items-center h-full justify-end">
          <span class="text-blue-600 text-sm mb-1">X.X</span>
          <div class="w-12 bg-blue-500 rounded-t h-15/20"></div>
          <span class="text-white text-xs absolute bottom-1">年4</span>
        </div>
        <div class="flex flex-col items-center h-full justify-end">
          <span class="text-blue-600 text-sm mb-1">X.X</span>
          <div class="w-12 bg-blue-500 rounded-t h-17/20"></div>
          <span class="text-white text-xs absolute bottom-1">年5</span>
        </div>
        <div class="flex flex-col items-center h-full justify-end">
          <span class="text-blue-600 text-sm mb-1">X.X</span>
          <div class="w-12 bg-blue-500 rounded-t h-18/20"></div>
          <span class="text-white text-xs absolute bottom-1">年6</span>
        </div>
      </div>
    </div>
  </div>
  <!-- キーメッセージ -->
  <div class="border-t border-gray-200">
    <p class="text-2xl">
      <span class="text-blue-600 mr-1">▶</span>
      <span class="text-blue-600 font-bold">対象分野</span>
      <span class="text-gray-800"> 市場規模は 年</span>
      <span class="text-blue-600 font-bold text-4xl">XX%</span>
      <span class="text-gray-800">成長</span>
    </p>
  </div>
  <!-- フッター -->
  <div class="flex justify-between">
    <span class="text-blue-600 text-xs">企業名</span>
    <span class="text-gray-500 text-2xs">【出典】出典情報</span>
  </div>
</div>

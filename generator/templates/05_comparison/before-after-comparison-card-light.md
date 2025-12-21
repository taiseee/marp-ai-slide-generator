---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  ビフォーアフター比較（明るい背景・カード形式）
  ラベル、数値、説明文を含むカード

  JSON構造の例:
  {
    "type": "before-after-comparison-card-light",
    "data": {
      "title": "導入効果",
      "beforeLabel": "従来",
      "beforeValue": "4",
      "beforeUnit": "分",
      "beforeDescription": "1回の出荷にかかる時間",
      "arrowLabel": "導入後",
      "afterLabel": "ソリューション導入後",
      "afterValue": "12",
      "afterUnit": "秒",
      "afterDescription": "1回の出荷にかかる時間"
    }
  }
-->

<div class="h-full">
  <h2 class="text-2xl font-bold text-gray-800 text-center mb-4">導入効果</h2>
  <div class="flex items-center justify-center gap-8 h-4/5">
    <!-- Before -->
    <div class="bg-gray-100 rounded-xl p-8 text-center w-2/5">
      <div class="inline-block bg-gray-600 text-white px-4 py-1 rounded-full text-sm mb-4">従来</div>
      <p class="text-6xl font-bold text-gray-700">XX<span class="text-2xl">単位</span></p>
      <p class="text-sm text-gray-500 mt-2">比較対象の説明文</p>
    </div>
    <!-- Arrow -->
    <div class="flex flex-col items-center">
      <i class="fa-solid fa-arrow-right text-blue-500 text-4xl"></i>
      <p class="text-2xs text-gray-500 mt-2">導入後</p>
    </div>
    <!-- After -->
    <div class="bg-blue-50 rounded-xl p-8 text-center w-2/5 border-2 border-blue-400">
      <div class="inline-block bg-blue-500 text-white px-4 py-1 rounded-full text-sm mb-4">ソリューション導入後</div>
      <p class="text-6xl font-bold text-blue-600">XX<span class="text-2xl">単位</span></p>
      <p class="text-sm text-gray-500 mt-2">比較対象の説明文</p>
    </div>
  </div>
</div>

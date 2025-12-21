---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  ビフォーアフター比較（タイトル付き）
  タイトルと数値を上下に配置

  JSON構造の例:
  {
    "type": "before-after-comparison-split-titled",
    "data": {
      "title": "比較タイトル",
      "beforeValue": "XX",
      "beforeUnit": "単位",
      "afterValue": "XX",
      "afterUnit": "単位"
    }
  }
-->

<div class="h-full flex flex-col bg-white">
  <div class="text-center py-4">
    <h2 class="text-2xl font-bold text-gray-800">比較タイトル</h2>
  </div>
  <div class="flex-1 flex">
    <!-- Before側 -->
    <div class="w-1/2 relative">
      <div class="absolute inset-0 bg-gradient-to-b from-gray-100 to-gray-200"></div>
      <div class="absolute inset-0 flex flex-col items-center justify-center text-gray-800">
        <p class="text-8xl font-bold">XX<span class="text-4xl">単位</span></p>
      </div>
    </div>
    <!-- Arrow -->
    <div class="absolute left-1/2 top-1/2 transform -translate-x-1/2 z-10">
      <div class="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center">
        <i class="fa-solid fa-arrow-right text-white text-3xl"></i>
      </div>
    </div>
    <!-- After側 -->
    <div class="w-1/2 relative">
      <div class="absolute inset-0 bg-gradient-to-b from-blue-50 to-blue-100"></div>
      <div class="absolute inset-0 flex flex-col items-center justify-center">
        <p class="text-8xl font-bold text-blue-600">XX<span class="text-4xl">単位</span></p>
      </div>
    </div>
  </div>
</div>

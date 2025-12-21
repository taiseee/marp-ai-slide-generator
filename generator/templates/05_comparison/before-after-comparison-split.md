---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  ビフォーアフター比較（左右分割）
  導入前後の数値変化を劇的に見せるレイアウト

  JSON構造の例:
  {
    "type": "before-after-comparison-split",
    "data": {
      "beforeLabel": "Before",
      "beforeValue": "XX",
      "beforeUnit": "単位",
      "afterLabel": "After",
      "afterValue": "XX",
      "afterUnit": "単位"
    }
  }
-->

<div class="h-full flex">
  <!-- Before側 -->
  <div class="w-1/2 relative bg-gray-100">
    <div class="absolute inset-0 flex flex-col items-center justify-center text-gray-800">
      <p class="text-lg mb-2">Before</p>
      <p class="text-7xl font-bold">XX<span class="text-3xl">単位</span></p>
    </div>
  </div>
  <!-- Arrow -->
  <div class="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
    <div class="bg-blue-500 rounded-full p-3">
      <i class="fa-solid fa-arrow-right text-white text-2xl"></i>
    </div>
  </div>
  <!-- After側 -->
  <div class="w-1/2 relative bg-blue-50">
    <div class="absolute inset-0 flex flex-col items-center justify-center">
      <p class="text-lg mb-2 text-gray-700">After</p>
      <p class="text-7xl font-bold text-blue-600">XX<span class="text-3xl">単位</span></p>
    </div>
  </div>
</div>

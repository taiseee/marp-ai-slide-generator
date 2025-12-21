---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  ビジネスモデルフロー（1対多のSaaS型）
  自社→サービス→複数顧客のフロー

  JSON構造の例:
  {
    "type": "business-model-flow-one-to-many",
    "data": {
      "numberLabel": "2",
      "title": "SaaS型",
      "company": {
        "name": "自社",
        "image": "path/to/product.png"
      },
      "serviceLabel": "サービス内容",
      "moneySymbol": "$",
      "customers": [
        { "icon": "building", "name": "顧客タイプA" },
        { "icon": "building", "name": "顧客タイプB" },
        { "icon": "building", "name": "顧客タイプC" }
      ]
    }
  }
-->

<div class="h-full">
  <div class="flex flex-col text-center mb-6 items-center">
    <h2 class="text-3xl font-bold text-gray-800">
      <span class="text-blue-500">2.</span>"SaaS型"
    </h2>
    <div class="w-32 h-1 bg-blue-500 mx-auto mt-2"></div>
  </div>
  <div class="flex items-center justify-center gap-8">
    <!-- 自社 -->
    <div class="text-center">
      <p class="text-blue-500 font-bold mb-2">自社</p>
      <div class="w-48 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
        <span class="text-gray-500">製品画像</span>
      </div>
    </div>
    <!-- 矢印と説明 -->
    <div class="flex flex-col items-center gap-2">
      <span class="text-sm text-gray-600 mb-1">サービス内容</span>
      <div class="flex flex-col gap-1">
        <i class="fa-solid fa-arrow-right text-gray-500 text-lg"></i>
        <i class="fa-solid fa-arrow-right text-gray-500 text-lg"></i>
        <i class="fa-solid fa-arrow-right text-gray-500 text-lg"></i>
      </div>
      <div class="w-10 h-10 border-2 border-gray-400 rounded-full flex items-center justify-center mt-2">
        <span class="text-gray-600 font-bold">$</span>
      </div>
    </div>
    <!-- 顧客群 -->
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-3">
        <i class="fa-solid fa-building text-4xl text-gray-600"></i>
        <span class="text-gray-800 font-bold">顧客タイプA</span>
      </div>
      <div class="flex items-center gap-3">
        <i class="fa-solid fa-building text-4xl text-gray-600"></i>
        <span class="text-gray-800 font-bold">顧客タイプB</span>
      </div>
      <div class="flex items-center gap-3">
        <i class="fa-solid fa-building text-4xl text-gray-600"></i>
        <span class="text-gray-800 font-bold">顧客タイプC</span>
      </div>
    </div>
  </div>
</div>

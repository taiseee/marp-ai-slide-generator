---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  ビジネスモデルフロー（1対1の買い切り型）
  自社→製品→顧客の単純なフロー

  JSON構造の例:
  {
    "type": "business-model-flow-one-to-one",
    "data": {
      "numberLabel": "1",
      "title": "買い切り型",
      "company": {
        "name": "自社",
        "image": "path/to/product.png"
      },
      "serviceLabel": "サービス内容",
      "moneySymbol": "$",
      "customer": {
        "icon": "building",
        "name": "顧客"
      }
    }
  }
-->

<div class="h-full">
  <div class="flex flex-col text-center mb-6 items-center">
    <h2 class="text-3xl font-bold text-gray-800">
      <span class="text-blue-500">1.</span>"買い切り型"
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
    <div class="flex flex-col items-center gap-4">
      <div class="flex items-center gap-2">
        <span class="text-sm text-gray-600">サービス内容</span>
        <i class="fa-solid fa-arrow-right text-gray-500 text-xl"></i>
      </div>
      <div class="flex items-center gap-2">
        <i class="fa-solid fa-arrow-left text-gray-500 text-xl"></i>
        <div class="w-10 h-10 border-2 border-gray-400 rounded-full flex items-center justify-center">
          <span class="text-gray-600 font-bold">$</span>
        </div>
      </div>
    </div>
    <!-- 顧客 -->
    <div class="text-center">
      <i class="fa-solid fa-building text-6xl text-gray-600 mb-2"></i>
      <p class="text-gray-800 font-bold">顧客</p>
    </div>
  </div>
</div>

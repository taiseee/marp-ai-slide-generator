---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  推薦コメントスライド（大きな引用符デザイン）
  装飾的な引用符と発言者情報を中央配置

  JSON構造の例:
  {
    "type": "testimonial-quote-big-quote",
    "data": {
      "quote": "推薦コメントの本文がここに入ります。発言者の考えや評価を記載します。強調したい部分はhighlightで指定できます。",
      "highlight": "強調したいフレーズ",
      "personName": "発言者の氏名",
      "personTitle": "所属組織・役職",
      "personImage": "path/to/person.jpg"
    }
  }
-->

<div class="h-full flex flex-col justify-center">
  <div class="relative">
    <!-- 引用符 -->
    <div class="absolute -top-4 -left-2 text-8xl text-blue-200 font-serif">"</div>
    <!-- 引用文 -->
    <div class="pl-12 pr-8">
      <p class="text-2xl text-gray-800 leading-relaxed">
        推薦コメントの本文がここに入ります。発言者の考えや評価を記載します。<span class="text-blue-500 font-bold">強調したいフレーズ</span>を含めることができます。
      </p>
    </div>
    <!-- 引用符（閉じ） -->
    <div class="absolute -bottom-8 right-8 text-8xl text-blue-200 font-serif">"</div>
  </div>
  <!-- 発言者情報 -->
  <div class="flex items-center gap-4 mt-12 pl-12">
    <div class="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
      <i class="fa-solid fa-user text-gray-400 text-2xl"></i>
    </div>
    <div>
      <p class="text-lg font-bold text-gray-800">発言者の氏名</p>
      <p class="text-sm text-gray-600">所属組織・役職</p>
    </div>
  </div>
</div>

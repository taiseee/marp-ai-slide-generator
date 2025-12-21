---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  推薦コメントスライド（複数コメントカード）
  2x2グリッドで複数の推薦コメントを表示

  JSON構造の例:
  {
    "type": "testimonial-quote-grid-cards",
    "data": {
      "title": "お客様の声",
      "testimonials": [
        {
          "personName": "田中 太郎",
          "personTitle": "株式会社ABC 物流部長",
          "personImage": "path/to/person1.jpg",
          "quote": "導入後、出荷効率が大幅に向上しました。",
          "rating": 5
        },
        {
          "personName": "佐藤 花子",
          "personTitle": "株式会社XYZ EC事業部",
          "personImage": "path/to/person2.jpg",
          "quote": "24時間稼働できるようになりました。",
          "rating": 5
        },
        {
          "personName": "山田 一郎",
          "personTitle": "DEF物流株式会社 代表取締役",
          "personImage": "path/to/person3.jpg",
          "quote": "自動化により安定した運営ができるようになりました。",
          "rating": 4.5
        },
        {
          "personName": "鈴木 次郎",
          "personTitle": "GHI株式会社 倉庫管理",
          "personImage": "path/to/person4.jpg",
          "quote": "導入サポートが手厚く、スムーズに移行できました。",
          "rating": 5
        }
      ]
    }
  }
-->

<div class="h-full flex flex-col">
  <h2 class="text-base font-bold text-gray-800 text-center mb-2">お客様の声</h2>
  <div class="grid grid-cols-2 gap-2 flex-1">
    <!-- コメント1 -->
    <div class="bg-gray-50 rounded-lg p-2">
      <div class="flex items-center gap-2 mb-1">
        <div class="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center">
          <i class="fa-solid fa-user text-gray-400 text-xs"></i>
        </div>
        <div>
          <p class="text-2xs font-bold text-gray-800">田中 太郎</p>
          <p class="text-3xs text-gray-500">株式会社ABC 物流部長</p>
        </div>
      </div>
      <p class="text-2xs text-gray-700 leading-relaxed">「導入後、出荷効率が大幅に向上しました。」</p>
      <div class="flex gap-0.5 mt-1">
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
      </div>
    </div>
    <!-- コメント2 -->
    <div class="bg-gray-50 rounded-lg p-2">
      <div class="flex items-center gap-2 mb-1">
        <div class="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center">
          <i class="fa-solid fa-user text-gray-400 text-xs"></i>
        </div>
        <div>
          <p class="text-2xs font-bold text-gray-800">佐藤 花子</p>
          <p class="text-3xs text-gray-500">株式会社XYZ EC事業部</p>
        </div>
      </div>
      <p class="text-2xs text-gray-700 leading-relaxed">「24時間稼働できるようになりました。」</p>
      <div class="flex gap-0.5 mt-1">
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
      </div>
    </div>
    <!-- コメント3 -->
    <div class="bg-gray-50 rounded-lg p-2">
      <div class="flex items-center gap-2 mb-1">
        <div class="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center">
          <i class="fa-solid fa-user text-gray-400 text-xs"></i>
        </div>
        <div>
          <p class="text-2xs font-bold text-gray-800">山田 一郎</p>
          <p class="text-3xs text-gray-500">DEF物流株式会社 代表取締役</p>
        </div>
      </div>
      <p class="text-2xs text-gray-700 leading-relaxed">「自動化により安定した運営ができるようになりました。」</p>
      <div class="flex gap-0.5 mt-1">
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star-half-stroke text-yellow-400 text-3xs"></i>
      </div>
    </div>
    <!-- コメント4 -->
    <div class="bg-gray-50 rounded-lg p-2">
      <div class="flex items-center gap-2 mb-1">
        <div class="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center">
          <i class="fa-solid fa-user text-gray-400 text-xs"></i>
        </div>
        <div>
          <p class="text-2xs font-bold text-gray-800">鈴木 次郎</p>
          <p class="text-3xs text-gray-500">GHI株式会社 倉庫管理</p>
        </div>
      </div>
      <p class="text-2xs text-gray-700 leading-relaxed">「導入サポートが手厚く、スムーズに移行できました。」</p>
      <div class="flex gap-0.5 mt-1">
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
        <i class="fa-solid fa-star text-yellow-400 text-3xs"></i>
      </div>
    </div>
  </div>
</div>

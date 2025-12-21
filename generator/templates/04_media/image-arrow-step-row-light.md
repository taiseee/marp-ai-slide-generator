---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  画像ステップ（横並び・ライトテーマ）
  明るい背景で画像カードを横並びに矢印で連結

  JSON構造の例:
  {
    "type": "image-arrow-step-row-light",
    "data": {
      "title": "開発の歴史",
      "years": [
        {
          "year": "2021",
          "image": "path/to/img1.jpg",
          "label": "プロトタイプ開発",
          "highlight": false
        },
        {
          "year": "2022",
          "image": "path/to/img2.jpg",
          "label": "製品化",
          "highlight": false
        },
        {
          "year": "2023",
          "image": "path/to/img3.jpg",
          "label": "量産開始",
          "highlight": false
        },
        {
          "year": "2024",
          "image": "path/to/img4.jpg",
          "label": "グローバル展開",
          "highlight": true
        }
      ]
    }
  }
-->

<div class="h-full">
  <h2 class="text-xl font-bold text-gray-800 text-center mb-4">開発の歴史</h2>
  <div class="flex gap-4 h-3/4">
    <!-- 2021 -->
    <div class="flex-1 flex flex-col">
      <div class="flex-1 bg-gray-100 rounded-lg p-2 mb-2 flex items-center justify-center">
        <span class="text-gray-400">画像</span>
      </div>
      <div class="text-center">
        <p class="text-lg font-bold text-gray-800">2021</p>
        <p class="text-xs text-gray-500">プロトタイプ開発</p>
      </div>
    </div>
    <!-- 矢印 -->
    <div class="flex items-center">
      <i class="fa-solid fa-arrow-right text-gray-400"></i>
    </div>
    <!-- 2022 -->
    <div class="flex-1 flex flex-col">
      <div class="flex-1 bg-gray-100 rounded-lg p-2 mb-2 flex items-center justify-center">
        <span class="text-gray-400">画像</span>
      </div>
      <div class="text-center">
        <p class="text-lg font-bold text-gray-800">2022</p>
        <p class="text-xs text-gray-500">製品化</p>
      </div>
    </div>
    <!-- 矢印 -->
    <div class="flex items-center">
      <i class="fa-solid fa-arrow-right text-gray-400"></i>
    </div>
    <!-- 2023 -->
    <div class="flex-1 flex flex-col">
      <div class="flex-1 bg-gray-100 rounded-lg p-2 mb-2 flex items-center justify-center">
        <span class="text-gray-400">画像</span>
      </div>
      <div class="text-center">
        <p class="text-lg font-bold text-gray-800">2023</p>
        <p class="text-xs text-gray-500">量産開始</p>
      </div>
    </div>
    <!-- 矢印 -->
    <div class="flex items-center">
      <i class="fa-solid fa-arrow-right text-blue-500"></i>
    </div>
    <!-- 2024（ハイライト） -->
    <div class="flex-1 flex flex-col">
      <div class="flex-1 bg-blue-50 border-2 border-blue-500 rounded-lg p-2 mb-2 flex items-center justify-center">
        <span class="text-blue-400">画像</span>
      </div>
      <div class="text-center">
        <p class="text-lg font-bold text-blue-500">2024</p>
        <p class="text-xs text-blue-600">グローバル展開</p>
      </div>
    </div>
  </div>
</div>

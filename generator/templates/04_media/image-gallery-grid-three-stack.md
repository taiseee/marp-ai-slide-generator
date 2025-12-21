---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  ラベル付き画像ギャラリー（3段スタック・グリッド）
  各列に縦3枚、下部にラベル。列数は可変（例は4列）

  JSON構造の例:
  {
    "type": "image-gallery-grid-three-stack",
    "data": {
      "years": [
        {
          "year": "2021",
          "images": ["path/to/img1.jpg", "path/to/img2.jpg", "path/to/img3.jpg"],
          "highlight": false
        },
        {
          "year": "2022",
          "images": ["path/to/img4.jpg", "path/to/img5.jpg", "path/to/img6.jpg"],
          "highlight": false
        },
        {
          "year": "2023",
          "images": ["path/to/img7.jpg", "path/to/img8.jpg", "path/to/img9.jpg"],
          "highlight": false
        },
        {
          "year": "2024",
          "images": ["path/to/img10.jpg", "path/to/img11.jpg", "path/to/img12.jpg"],
          "highlight": true
        }
      ]
    }
  }
-->

<div class="h-full bg-gray-50">
  <div class="grid grid-cols-4 gap-2 h-4/5">
    <!-- 2021年 -->
    <div class="flex flex-col gap-1">
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像1</div>
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像2</div>
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像3</div>
    </div>
    <!-- 2022年 -->
    <div class="flex flex-col gap-1">
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像4</div>
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像5</div>
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像6</div>
    </div>
    <!-- 2023年 -->
    <div class="flex flex-col gap-1">
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像7</div>
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像8</div>
      <div class="h-1/3 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">画像9</div>
    </div>
    <!-- 2024年（ハイライト） -->
    <div class="flex flex-col gap-1">
      <div class="h-1/3 bg-blue-100 rounded flex items-center justify-center text-blue-400 text-xs">画像10</div>
      <div class="h-1/3 bg-blue-100 rounded flex items-center justify-center text-blue-400 text-xs">画像11</div>
      <div class="h-1/3 bg-blue-100 rounded flex items-center justify-center text-blue-400 text-xs">画像12</div>
    </div>
  </div>
  <!-- ラベル -->
  <div class="grid grid-cols-4 gap-2 mt-2">
    <p class="text-center text-gray-700 text-xl font-bold">2021</p>
    <p class="text-center text-gray-700 text-xl font-bold">2022</p>
    <p class="text-center text-gray-700 text-xl font-bold">2023</p>
    <p class="text-center text-blue-600 text-xl font-bold">2024</p>
  </div>
</div>

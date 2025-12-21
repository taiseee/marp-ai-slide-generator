---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  縦型タイムライン＋2×2画像ギャラリー
  左側に縦型タイムライン、右側に2×2ギャラリーを配置

  JSON構造の例:
  {
    "type": "image-vertical-timeline-two-by-two-gallery",
    "data": {
      "title": "沿革",
      "timeline": [
        {
          "year": "XXXX年",
          "label": "マイルストーン1",
          "highlight": false
        },
        {
          "year": "XXXX年",
          "label": "マイルストーン2",
          "highlight": false
        },
        {
          "year": "XXXX年",
          "label": "マイルストーン3",
          "highlight": false
        },
        {
          "year": "XXXX年",
          "label": "マイルストーン4",
          "highlight": true
        }
      ],
      "images": [
        "path/to/img1.jpg",
        "path/to/img2.jpg",
        "path/to/img3.jpg",
        "path/to/img4.jpg"
      ]
    }
  }
-->

<div class="h-full">
  <div class="flex gap-8">
    <!-- 左側: タイムライン -->
    <div class="w-1/3">
      <h2 class="text-lg font-bold text-gray-800 mb-4">沿革</h2>
      <div class="space-y-4">
        <div class="flex gap-3">
          <div class="flex flex-col items-center">
            <div class="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div class="w-0.5 h-12 bg-gray-300"></div>
          </div>
          <div>
            <p class="text-sm font-bold text-gray-800">XXXX年</p>
            <p class="text-xs text-gray-600">マイルストーン1</p>
          </div>
        </div>
        <div class="flex gap-3">
          <div class="flex flex-col items-center">
            <div class="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div class="w-0.5 h-12 bg-gray-300"></div>
          </div>
          <div>
            <p class="text-sm font-bold text-gray-800">XXXX年</p>
            <p class="text-xs text-gray-600">マイルストーン2</p>
          </div>
        </div>
        <div class="flex gap-3">
          <div class="flex flex-col items-center">
            <div class="w-3 h-3 bg-gray-400 rounded-full"></div>
            <div class="w-0.5 h-12 bg-gray-300"></div>
          </div>
          <div>
            <p class="text-sm font-bold text-gray-800">XXXX年</p>
            <p class="text-xs text-gray-600">マイルストーン3</p>
          </div>
        </div>
        <div class="flex gap-3">
          <div class="flex flex-col items-center">
            <div class="w-4 h-4 bg-blue-500 rounded-full"></div>
          </div>
          <div>
            <p class="text-sm font-bold text-blue-500">XXXX年</p>
            <p class="text-xs text-blue-600">マイルストーン4</p>
          </div>
        </div>
      </div>
    </div>
    <!-- 右側: 画像ギャラリー -->
    <div class="w-2/3 grid grid-cols-2 gap-3">
      <div class="bg-gray-100 rounded-lg flex items-center justify-center">
        <span class="text-gray-400">画像1</span>
      </div>
      <div class="bg-gray-100 rounded-lg flex items-center justify-center">
        <span class="text-gray-400">画像2</span>
      </div>
      <div class="bg-gray-100 rounded-lg flex items-center justify-center">
        <span class="text-gray-400">画像3</span>
      </div>
      <div class="bg-blue-50 border-2 border-blue-500 rounded-lg flex items-center justify-center">
        <span class="text-blue-400">最新画像</span>
      </div>
    </div>
  </div>
</div>

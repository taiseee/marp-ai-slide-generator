---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: ""
footer: ""
---

<!--
  分割画像 + テキストオーバーレイ（課題提示）
  1枚の背景画像を左右に分割し、それぞれに課題テキストを配置

  JSON構造の例:
  {
    "type": "image-overlay-split-problem",
    "data": {
      "title": "比較タイトル",
      "description": "説明文がここに入ります",
      "backgroundImage": "path/to/image.png",
      "opacity": 70,
      "left": {
        "lines": [
          "左側の選択肢1",
          "左側の選択肢2",
          "左側の選択肢3"
        ]
      },
      "right": {
        "lines": [
          "右側の選択肢1",
          "右側の選択肢2",
          "右側の選択肢3"
        ]
      }
    }
  }
-->

<div class="h-full relative">
  <!-- 背景プレースホルダー -->
  <div class="absolute inset-0 bg-gray-200 flex items-center justify-center">
    <span class="text-gray-400 text-lg">背景画像（倉庫・作業風景など）</span>
  </div>
  <!-- コンテンツ -->
  <div class="relative h-full flex flex-col justify-center gap-4">
    <!-- タイトル・説明エリア -->
    <div class="px-6">
      <div class="bg-white/70 px-3 py-2 rounded-lg inline-block">
        <h2 class="text-xl font-bold text-gray-800">比較タイトル</h2>
        <p class="text-sm text-gray-600">説明文がここに入ります</p>
      </div>
    </div>
    <!-- 左右分割コンテンツ -->
    <div class="grid grid-cols-2 gap-4 px-6">
      <!-- 左側 -->
      <div class="bg-white/70 p-4 rounded-lg border border-gray-300">
        <p class="text-gray-800 text-sm font-bold leading-relaxed">左側の選択肢1</p>
        <p class="text-gray-800 text-sm font-bold leading-relaxed">左側の選択肢2</p>
        <p class="text-gray-800 text-sm font-bold leading-relaxed">左側の選択肢3</p>
      </div>
      <!-- 右側 -->
      <div class="bg-white/70 p-4 rounded-lg border border-gray-300">
        <p class="text-gray-800 text-sm font-bold leading-relaxed">右側の選択肢1</p>
        <p class="text-gray-800 text-sm font-bold leading-relaxed">右側の選択肢2</p>
        <p class="text-gray-800 text-sm font-bold leading-relaxed">右側の選択肢3</p>
      </div>
    </div>
  </div>
</div>

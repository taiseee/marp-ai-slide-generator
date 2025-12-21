---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  中央画像＋周囲注釈スライド（線付き）

  JSON構造の例:
  {
    "type": "centered-image-with-annotations",
    "data": {
      "title": "スライドタイトルがここに入ります",
      "image": {
        "src": "path/to/image.png",
        "alt": "画像の説明"
      },
      "leftAnnotations": [
        { "title": "左側注釈タイトル1:", "description": "注釈の説明文がここに入ります..." },
        { "title": "左側注釈タイトル2:", "description": "注釈の説明文がここに入ります..." }
      ],
      "rightAnnotations": [
        { "title": "右側注釈タイトル:", "description": "注釈の説明文がここに入ります..." }
      ],
      "lines": [
        { "position": "left-40", "top": "top-16", "width": "w-20", "rotate": "rotate-25" },
        { "position": "left-40", "top": "top-44", "width": "w-20", "rotate": "-rotate-15" },
        { "position": "right-40", "top": "top-1/2 -translate-y-1/2", "width": "w-40", "rotate": "-rotate-10" }
      ],
      "caption": "キャプション・出典情報をここに記載します"
    }
  }
-->

<div class="h-full flex flex-col gap-2">
  <h2 class="text-2xl font-bold text-gray-800 mb-2">スライドタイトルがここに入ります</h2>
  <div class="flex-1 flex items-center relative">
    <!-- Left Column -->
    <div class="w-1/4 flex flex-col gap-2">
      <div>
        <p class="text-xs font-bold text-gray-800">左側注釈タイトル1:</p>
        <p class="text-2xs text-gray-700">注釈の説明文がここに入ります。詳細な内容を記載できます。</p>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-800">左側注釈タイトル2:</p>
        <p class="text-2xs text-gray-700">注釈の説明文がここに入ります。補足情報を記載できます。</p>
      </div>
    </div>
    <!-- Center Image -->
    <div class="w-1/2 flex items-center justify-center">
      <img src="path/to/image.png" alt="画像の説明" class=" object-contain">
    </div>
    <!-- Right Column -->
    <div class="w-1/4 flex flex-col justify-center">
      <div>
        <p class="text-xs font-bold text-gray-800">右側注釈タイトル:</p>
        <p class="text-2xs text-gray-700">注釈の説明文がここに入ります。関連情報を記載できます。</p>
      </div>
    </div>
    <!-- 棒線（absolute + rotate） -->
    <div class="absolute left-40 top-16 w-20 border-t-2 border-gray-500 transform rotate-25"></div>
    <div class="absolute left-40 top-44 w-20 border-t-2 border-gray-500 transform -rotate-15"></div>
    <div class="absolute right-40 top-1/2 w-40 border-t-2 border-gray-500 transform -translate-y-1/2 -rotate-10"></div>
  </div>
  <p class="text-xs text-gray-600 text-center">キャプション・出典情報をここに記載します</p>
</div>

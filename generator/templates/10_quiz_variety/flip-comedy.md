---
marp: true
theme: deskrex
size: 16:9
paginate: false
---

<!--
  フリップ芸スライド

  画像が全面表示、中央下部に赤字＋黒背景ボックスでテロップ。
  粗品のR-1スタイル。

  JSON構造の例:
  {
    "type": "flip-comedy",
    "data": {
      "image": "assets/images/example.png",
      "text": "テロップテキストが\nここに入ります"
    }
  }
-->

<div class="absolute inset-0 bg-gray-300">
  <div class="w-full h-full flex items-center justify-center text-gray-500 text-xl">
    [画像がここに入る]
  </div>
</div>
<div class="absolute bottom-8 left-0 right-0 flex justify-center px-8">
  <div class="bg-black bg-opacity-70 px-6 py-3 rounded">
    <h2 class="text-3xl font-black text-red-500 leading-tight text-center">テロップテキストが<br/>ここに入ります</h2>
  </div>
</div>

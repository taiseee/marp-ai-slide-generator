---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: ""
footer: ""
---
<!--
  画像のみを大きく表示するスライド（オプションで中央テキスト対応）
  スクリーンショットや図表をそのまま見せたい場合、
  または背景画像にキャッチコピーを重ねたい場合に使用

  JSON構造の例（画像のみ）:
  {
    "type": "only-image",
    "data": {
      "src": "path/to/image.jpg",
      "alt": "画像説明"
    }
  }

  JSON構造の例（中央テキスト付き）:
  {
    "type": "only-image",
    "data": {
      "src": "path/to/background.jpg",
      "alt": "背景画像",
      "centerText": "キャッチコピーがここに入ります"
    }
  }
-->

<!-- パターン1: 画像のみ -->
<div class="h-full">
  <img src="[[image.jpg]]" alt="背景画像（フルブリード表示）" class="absolute inset-0 w-full h-full object-cover">
</div>

---

<!-- パターン2: 中央テキスト付き -->
<div class="h-full">
  <img src="[[background.jpg]]" alt="背景画像（倉庫、工場など）" class="absolute inset-0 w-full h-full object-cover">
  <div class="absolute inset-0 flex items-center justify-center">
    <p class="text-white text-4xl font-bold text-center px-8 drop-shadow-lg">キャッチコピーがここに入ります</p>
  </div>
</div>

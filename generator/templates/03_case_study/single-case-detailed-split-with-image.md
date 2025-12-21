---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
style: |
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---
<!--
  単一事例詳細紹介スライド（左右分割レイアウト）

  HBS使用時のパラメータ:
  - description: タイトル下の説明文（省略可）
  - imageRatio: グリッド比率（5刻み: 30, 35, 40, ... 70、省略時は50）
    例: imageRatio: 60 → grid-cols-[60%_40%]

  - case.image.width: 画像の横幅（Tailwind値、省略時はfull）
    例: "8/10", "9/10", "full"
  - case.image.height: 画像の高さ（Tailwind値、省略時はfull）
    例: "full", "auto", "6/10"

  JSON例:
  {
    "type": "single-case-detailed-split-with-image",
    "data": {
      "title": "メインタイトル",
      "imageRatio": 60,
      "case": {
        "title": "事例タイトル",
        "image": {
          "src": "/path/to/image.png",
          "alt": "画像の説明",
          "width": "8/10",
          "height": "full"
        },
        "description": "詳細説明文"
      }
    }
  }
-->
<div class="flex flex-col">
  <div class="mb-2">
    <p class="text-2xl font-bold mb-1">[メインタイトル]</p>
    <p class="text-sm text-gray-600">[説明がここに入ります]</p>
  </div>
  <div class="grid grid-cols-[60%_40%] gap-6">
    <div class="flex items-center justify-center">
      <img src="[画像ファイルパス]" alt="[事例画像]" class="w-8/10 h-full object-cover rounded-lg">
    </div>
    <div class="flex flex-col justify-start">
      <p class="text-base font-bold mb-2">[事例タイトル・名称]</p>
      <a href="[参考URL]" class="text-blue-500 hover:text-blue-700 mb-3 text-2xs">[参考リンク・情報源]</a>
      <p class="text-gray-700 text-sm leading-relaxed">[事例の詳細説明]100-150文字程度で説明します。</p>
    </div>
  </div>
</div>

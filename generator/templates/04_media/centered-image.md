---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
# 白黒を起点にシンプルにしつつ、青色は改善点や論点への注目の際に、緑色は成功やプラスの転換の際に使う。
style: |
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---
<!--
  centered-image: 単一画像の中央配置スライド

  JSON構造の例:
  {
    "type": "centered-image",
    "data": {
      "title": "画像のタイトル",
      "description": "画像の説明（省略可）",
      "image": {
        "src": "path/to/image.png",
        "alt": "画像の説明"
      },
      "imageWidth": "w-8/10",   // Tailwindクラス形式で指定（省略時: w-10/10）
      "imageHeight": "h-6/10"  // Tailwindクラス形式で指定（省略可）
    }
  }

  imageWidthの例:
  - "w-10/10" (100% - デフォルト)
  - "w-8/10" (80%)
  - "w-6/10" (60%)
  - "w-1/2" (50%)
  - "w-2/3" (66.7%)
  - "w-3/4" (75%)

  imageHeightの例:
  - "h-6/10" (60%)
  - "h-1/2" (50%)
  - "h-2/3" (66.7%)
  - "h-3/4" (75%)
  - "h-full" (100%)
-->
<!-- 単一画像の詳細紹介スライド -->
<div class="flex flex-col h-full">
  <!-- メインタイトルとサブタイトル -->
  <div>
    <h2 class="text-2xl font-bold text-gray-800">[画像のタイトル]</h2>
    <p class="text-sm text-gray-600 mt-1">[画像の説明]</p>
  </div>
  <!-- 中央に大きな画像の表示 -->
  <div class="flex-1 flex items-center justify-center">
    <img src="https://placehold.co/800x450/e2e8f0/64748b?text=Placeholder+Image" alt="プレースホルダ画像" class="w-7/10 object-contain">
  </div>
</div>

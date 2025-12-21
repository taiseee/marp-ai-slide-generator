---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  製品・サービス紹介スライド（左テキスト・右画像）複数ロゴ対応版

  product-hero-splitの拡張版。複数のロゴを横並びで表示可能。
  共同開発、パートナーシップ、複数ブランド紹介に最適。

  JSON構造の例:
  {
    "type": "product-hero-split-dual-logo",
    "data": {
      "bgClass": "bg-gradient-green-mid",
      "logos": [
        { "src": "logo1.png", "alt": "会社A" },
        { "src": "logo2.png", "alt": "会社B" }
      ],
      "logoClass": "w-12 h-12",
      "catchphrases": [
        "キャッチコピー1行目",
        "キャッチコピー2行目",
        "キャッチコピー3行目"
      ],
      "description": "サービスの説明文がここに入ります。",
      "productImage": {
        "src": "product.png",
        "alt": "製品画像"
      }
    }
  }
-->

<!-- _class: bg-gradient-green-mid -->
<!-- 製品・サービス紹介スライド（左テキスト・右画像）複数ロゴ対応 -->
<div class="h-screen grid grid-cols-2">
  <div class="flex flex-col gap-2">
    <div class="flex items-center gap-4">
      <img src="[ロゴ1画像パス]" alt="[会社A]" class="w-8 h-8">
      <img src="[ロゴ2画像パス]" alt="[会社B]" class="w-8 h-8">
    </div>
    <div class="flex flex-col">
      <p class="text-xl font-bold text-gray-800">[キャッチコピー1行目]</p>
      <p class="text-xl font-bold text-gray-800">[キャッチコピー2行目]</p>
      <p class="text-xl font-bold text-gray-800">[キャッチコピー3行目]</p>
    </div>
    <div class="text-base text-gray-700">
      <p>[サービスの説明文がここに入ります。]</p>
    </div>
  </div>
  <div class="mt-24">
    <img src="[製品画像パス]" alt="[製品名]" class="h-auto">
  </div>
</div>

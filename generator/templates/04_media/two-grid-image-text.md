---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
# 白黒を起点にシンプルにしつつ、青色は改善点や論点への注目の際に、緑色は成功やプラスの転換の際に使う。
style: |
  @import url('https://cdn.tailwindcss.com/3.0.0');
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---

<!-- 2列グリッド画像・テキスト説明 -->

<h1 class="text-2xl font-bold mb-8">メインタイトル</h1>
<div class="grid grid-cols-2 gap-8">
  <div class="flex flex-col items-center">
    <img 
      src="../../../assets/placeholder-image.png" 
      alt="説明画像1" 
      class="w-full h-auto rounded-lg shadow-lg mb-4"
    >
    <p class="text-gray-700 mb-4 text-sm">
      左側の説明文がここに入ります。内容の詳細や特徴について記載します。
    </p>
  </div>
  <div class="p-4 flex flex-col items-center">
    <img 
      src="../../../assets/placeholder-image2.png" 
      alt="説明画像2" 
      class="w-full h-auto rounded-lg shadow-lg mb-4"
    >
    <p class="text-gray-700 mb-4 text-sm">
      右側の説明文がここに入ります。補足情報や関連事項について記載します。
    </p>
  </div>
</div>
<div class="p-4 border-t border-gray-200">
  <p class="text-center text-gray-700 text-sm">
    → 詳細は <a href="https://example.com" class="text-blue-500 hover:text-blue-700 underline">@example</a> までお気軽にお問い合わせください！
  </p>
</div>
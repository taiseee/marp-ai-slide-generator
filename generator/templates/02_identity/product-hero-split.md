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

<!-- _class: bg-gradient-green-mid -->
<!-- 製品・サービス紹介スライド（左テキスト・右画像） -->

<div class="h-screen relative overflow-hidden">
  <!-- 左側：テキスト情報 -->
  <div class="flex flex-col gap-2 relative z-10 w-1/2">
    <div class="flex items-center gap-4">
      <img src="[ロゴ画像パス]" alt="[サービス名]" class="w-16 h-10">
      <h2 class="text-lg font-bold text-gray-800">[サービス名]</h2>
    </div>
    <div class="flex flex-col">
      <p class="text-xl font-bold text-gray-800">[キャッチコピー1行目]</p>
      <p class="text-xl font-bold text-gray-800">[キャッチコピー2行目]</p>
      <p class="text-xl font-bold text-gray-800">[キャッチコピー3行目]</p>
    </div>
    <div class="text-base text-gray-700">
      <p>『<a href="[サービスURL]" class="font-bold text-blue-600 underline">[サービス名]</a>』は、[サービス説明文がここに入ります。]</p>
    </div>
  </div>
  <!-- 右側：製品画像（絶対配置） -->
  <div class="absolute right-0 top-10 transform -translate-y-1/2 z-0">
    <img
      src="[製品画像パス]"
      alt="[製品名]"
      class="h-auto"
    >
  </div>
</div>


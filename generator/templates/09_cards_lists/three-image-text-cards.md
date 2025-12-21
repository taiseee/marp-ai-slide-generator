---
marp: true
theme: deskrex
size: 16:9
paginate: true
footer: "@deskrex.ai"
style: |
  .feature-card { transition: transform 0.2s ease, box-shadow 0.2s ease; }
  .feature-card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(37, 99, 235, 0.12); }
---

<!-- 3カード（画像 + テキスト）汎用プレースホルダ -->
<div class="flex flex-col gap-2">
  <div>
    <h2 class="text-2xl font-bold text-gray-800">3つのハイライトをまとめるタイトル</h2>
    <p class="text-sm text-gray-600">スライドの目的や補足説明を1〜2文で記載してください。</p>
  </div>
  <div class="grid grid-cols-3 gap-6">
    <div class="flex flex-col items-center py-1">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">ポイントA</div>
      <div class="relative mb-3">
        <div class="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 via-blue-400 to-green-400 flex items-center justify-center text-[11px] font-semibold text-white">Image Placeholder</div>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">ここに簡潔な説明文を記載します。画像の内容や意味づけを補足してください。</p>
    </div>
    <div class="flex flex-col items-center py-1">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">ポイントB</div>
      <div class="relative mb-3">
        <div class="w-28 h-28 rounded-full bg-gradient-to-br from-blue-600 via-blue-400 to-green-300 flex items-center justify-center text-[11px] font-semibold text-white">Image Placeholder</div>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">差し替える画像やデータの背景・意義を1〜2文で記載してください。</p>
    </div>
    <div class="flex flex-col items-center py-1">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">ポイントC</div>
      <div class="relative mb-3">
        <div class="w-28 h-28 rounded-full bg-gradient-to-br from-blue-700 via-blue-500 to-green-200 flex items-center justify-center text-[11px] font-semibold text-white">Image Placeholder</div>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">要点や示したいメッセージを短く記載します。</p>
    </div>
  </div>
</div>

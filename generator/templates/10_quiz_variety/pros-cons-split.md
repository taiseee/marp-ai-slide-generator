---
marp: true
theme: deskrex
size: 16:9
paginate: false
---

<!--
  1人賛否：賛否分割スライド

  左右に割って賛成/反対を表示。
  prosActive/consActiveで強調側を切り替え。

  JSON構造の例:
  {
    "type": "pros-cons-split",
    "data": {
      "topic": "お題のテキストがここに入ります",
      "prosActive": true,
      "consActive": false,
      "prosTitle": "賛成側のタイトル",
      "prosContent": "賛成側の説明文がここに入ります",
      "consTitle": "反対側のタイトル",
      "consContent": "反対側の説明文がここに入ります"
    }
  }

  パターン:
  - prosActive: true, consActive: false → 賛成側強調
  - prosActive: false, consActive: true → 反対側強調
  - 両方false or 両方true → 両方表示
-->

<div class="h-full flex">
<div class="absolute top-4 left-0 right-0 text-center">
  <span class="text-xs text-gray-500">今日のお題</span>
  <h2 class="text-lg font-bold text-gray-800">お題のテキストがここに入ります</h2>
</div>
<div class="flex-1 bg-blue-50 flex flex-col justify-center p-6">
  <div class="text-center mb-4">
    <span class="text-sm font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">賛成</span>
  </div>
  <h3 class="text-xl font-bold text-blue-800 text-center mb-3">賛成側のタイトル</h3>
  <p class="text-sm text-blue-700 text-center">賛成側の説明文がここに入ります。<br/>理由や根拠を記載します。</p>
</div>
<div class="w-px bg-gray-300"></div>
<div class="flex-1 bg-gray-100 opacity-50 flex flex-col justify-center p-6">
  <div class="text-center mb-4">
    <span class="text-sm font-bold text-red-600 bg-red-100 px-3 py-1 rounded-full">反対</span>
  </div>
  <h3 class="text-xl font-bold text-red-800 text-center mb-3">反対側のタイトル</h3>
  <p class="text-sm text-red-700 text-center">反対側の説明文がここに入ります。<br/>理由や根拠を記載します。</p>
</div>
</div>

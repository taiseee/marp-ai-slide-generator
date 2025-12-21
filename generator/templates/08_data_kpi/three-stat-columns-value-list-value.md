---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  3列統計情報スライド（数値+リスト+数値）
  左右に数値、中央にリストを配置するレイアウト

  JSON構造の例:
  {
    "type": "three-stat-columns-value-list-value",
    "data": {
      "columns": [
        {
          "label": "問い合わせ",
          "value": "100",
          "unit": "件"
        },
        {
          "label": "業種",
          "items": ["食品", "アパレル", "事務用品"]
        },
        {
          "label": "1社の予算",
          "value": "3-30",
          "unit": "億円"
        }
      ],
      "bottomMessage": "このリストだけでも50億円の受注見込！",
      "highlightValue": "50億円"
    }
  }
-->

<div class="h-full">
  <div class="flex gap-4 h-3/4">
    <!-- 列1: 数値 -->
    <div class="flex-1 bg-gray-100 rounded-xl p-6 flex flex-col justify-center">
      <p class="text-sm text-gray-600 text-center mb-2">問い合わせ</p>
      <p class="text-6xl font-bold text-blue-500 text-center">XXX<span class="text-2xl">件</span></p>
    </div>
    <!-- 列2: リスト -->
    <div class="flex-1 bg-gray-100 rounded-xl p-6 flex flex-col justify-center">
      <p class="text-sm text-gray-600 text-center mb-4">業種</p>
      <div class="space-y-2 text-center">
        <p class="text-2xl font-bold text-blue-500">業種A</p>
        <p class="text-2xl font-bold text-blue-500">業種B</p>
        <p class="text-2xl font-bold text-blue-500">業種C</p>
      </div>
    </div>
    <!-- 列3: 数値範囲 -->
    <div class="flex-1 bg-gray-100 rounded-xl p-6 flex flex-col justify-center">
      <p class="text-sm text-gray-600 text-center mb-2">1社の予算</p>
      <p class="text-5xl font-bold text-blue-500 text-center">X-XX<span class="text-2xl">億円</span></p>
    </div>
  </div>
  <!-- ボトムメッセージ -->
  <div class="flex items-center justify-center mt-6">
    <i class="fa-solid fa-caret-right text-blue-500 text-2xl mr-2"></i>
    <p class="text-2xl text-gray-800">このリストだけでも<span class="text-blue-500 font-bold">XX億円</span>の受注見込！</p>
  </div>
</div>

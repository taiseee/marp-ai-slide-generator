---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  4象限サマリースライド（軸付き2x2グリッド）

  JSON構造の例:
  {
    "type": "four-quadrant-summary",
    "data": {
      "title": "タイトル",
      "description": "サブタイトルや説明文",
      "yAxisTop": "縦軸上ラベル",
      "yAxisBottom": "縦軸下ラベル",
      "xAxisLeft": "横軸左ラベル",
      "xAxisRight": "横軸右ラベル",
      "quadrants": [
        {
          "label": "左上",
          "title": "象限1タイトル",
          "description": "象限1の説明文"
        },
        {
          "label": "右上",
          "title": "象限2タイトル",
          "description": "象限2の説明文"
        },
        {
          "label": "左下",
          "title": "象限3タイトル",
          "description": "象限3の説明文"
        },
        {
          "label": "右下",
          "title": "象限4タイトル",
          "description": "象限4の説明文"
        }
      ]
    }
  }
-->

<!-- パターン1: 基本的な4象限サマリー -->
<h2 class="text-2xl font-bold text-gray-800">[[タイトル]]</h2>
<p class="text-base text-gray-600">[[サブタイトル・説明文]]</p>
<div class="flex gap-3 mt-3">
  <div class="flex flex-col justify-between text-2xs font-semibold text-gray-600 py-6">
    <span>[[縦軸上<br/>ラベル]]</span>
    <div class="flex-1 border border-gray-300 w-0 mx-4 my-2"></div>
    <span>[[縦軸下<br/>ラベル]]</span>
  </div>
  <div class="flex-1 flex flex-col gap-2">
    <div class="grid grid-cols-2 gap-4">
      <div class="rounded-2xl border border-gray-700 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-gray-700 mb-1">[[左上ラベル]]</p>
        <p class="text-sm font-semibold mb-1">[[象限1タイトル]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限1の説明文]]</p>
      </div>
      <div class="rounded-2xl border border-gray-700 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-gray-700 mb-1">[[右上ラベル]]</p>
        <p class="text-sm font-semibold mb-1">[[象限2タイトル]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限2の説明文]]</p>
      </div>
      <div class="rounded-2xl border border-gray-700 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-gray-700 mb-1">[[左下ラベル]]</p>
        <p class="text-sm font-semibold mb-1">[[象限3タイトル]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限3の説明文]]</p>
      </div>
      <div class="rounded-2xl border border-gray-700 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-gray-700 mb-1">[[右下ラベル]]</p>
        <p class="text-sm font-semibold mb-1">[[象限4タイトル]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限4の説明文]]</p>
      </div>
    </div>
    <div class="flex justify-between items-center text-2xs font-semibold text-gray-600">
      <span>[[横軸左ラベル]]</span>
      <div class="flex-1 border border-gray-300 mx-4"></div>
      <span>[[横軸右ラベル]]</span>
    </div>
  </div>
</div>

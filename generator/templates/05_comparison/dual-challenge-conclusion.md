---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  2つの立場の課題 → 結論テンプレート

  JSON構造の例:
  {
    "type": "dual-challenge-conclusion",
    "data": {
      "title": "課題と解決策のタイトル",
      "description": "課題の背景や目的の説明文",
      "left": {
        "icon": "user-tie",
        "label": "グループA",
        "challenges": [
          "グループAの課題1",
          "グループAの課題2",
          "グループAの課題3"
        ]
      },
      "right": {
        "icon": "laptop-code",
        "label": "グループB",
        "challenges": [
          "グループBの課題1",
          "グループBの課題2",
          "グループBの課題3"
        ]
      },
      "conclusion": {
        "icon": "lightbulb",
        "label": "解決策タイトル",
        "points": [
          "解決策のポイント1",
          "解決策のポイント2",
          "解決策のポイント3"
        ]
      }
    }
  }
-->

<h2 class="text-lg font-bold text-gray-800 mb-1">課題と解決策のタイトル</h2>
<p class="text-xs text-gray-600 mb-2">課題の背景や目的の説明文</p>
<div class="grid grid-cols-2 gap-3 mb-2">
  <!-- 左：グループA -->
  <div class="bg-white rounded-lg p-3 border border-gray-300">
    <div class="flex items-center gap-2 mb-2 pb-1 border-b border-gray-200">
      <i class="fa-solid fa-user-tie text-blue-600 text-base"></i>
      <span class="text-xs font-bold text-gray-800">グループA</span>
    </div>
    <ul class="space-y-0.5 list-disc list-inside">
      <li class="text-2xs text-gray-700">グループAの課題1</li>
      <li class="text-2xs text-gray-700">グループAの課題2</li>
      <li class="text-2xs text-gray-700">グループAの課題3</li>
    </ul>
  </div>
  <!-- 右：グループB -->
  <div class="bg-white rounded-lg p-3 border border-gray-300">
    <div class="flex items-center gap-2 mb-2 pb-1 border-b border-gray-200">
      <i class="fa-solid fa-laptop-code text-blue-600 text-base"></i>
      <span class="text-xs font-bold text-gray-800">グループB</span>
    </div>
    <ul class="space-y-0.5 list-disc list-inside">
      <li class="text-2xs text-gray-700">グループBの課題1</li>
      <li class="text-2xs text-gray-700">グループBの課題2</li>
      <li class="text-2xs text-gray-700">グループBの課題3</li>
    </ul>
  </div>
</div>
<!-- 矢印 -->
<div class="flex justify-center mb-1">
  <i class="fa-solid fa-arrow-down text-gray-400 text-lg"></i>
</div>
<!-- 結論 -->
<div class="bg-gray-50 rounded-lg p-3 border border-green-300">
  <div class="flex items-center gap-2 mb-1">
    <i class="fa-solid fa-lightbulb text-green-600 text-base"></i>
    <span class="text-xs font-bold text-gray-800">解決策タイトル</span>
  </div>
  <ul class="grid grid-cols-3 gap-2 list-disc list-inside">
    <li class="text-2xs text-gray-700">解決策のポイント1</li>
    <li class="text-2xs text-gray-700">解決策のポイント2</li>
    <li class="text-2xs text-gray-700">解決策のポイント3</li>
  </ul>
</div>

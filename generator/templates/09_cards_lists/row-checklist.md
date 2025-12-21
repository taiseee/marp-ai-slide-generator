---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  行形式チェックリスト

  参加者のレベルや理解度を確認するためのシンプルな行形式チェックリスト。
  左に番号と項目、右にチェックボックスを配置。

  JSON構造の例:
  {
    "type": "row-checklist",
    "data": {
      "title": "スキルチェック",
      "description": "あなたはいくつ当てはまりますか？",
      "items": [
        "チェック項目1の内容",
        "チェック項目2の内容",
        "チェック項目3の内容",
        "チェック項目4の内容",
        "チェック項目5の内容",
        "チェック項目6の内容",
        "チェック項目7の内容",
        "チェック項目8の内容"
      ],
      "footer": "X個以上：上級者 ／ X〜X個：中級者 ／ 0〜X個：初心者"
    }
  }
-->

<h2 class="text-2xl font-bold text-gray-800 mb-1">スキルチェック</h2>
<p class="text-base text-gray-600 mb-2">あなたはいくつ当てはまりますか？</p>
<div class="space-y-1">
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">1</span>
      <span class="text-xs text-gray-800">チェック項目1の内容がここに入ります</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">2</span>
      <span class="text-xs text-gray-800">チェック項目2の内容がここに入ります</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">3</span>
      <span class="text-xs text-gray-800">チェック項目3の内容がここに入ります</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">4</span>
      <span class="text-xs text-gray-800">チェック項目4の内容がここに入ります</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">5</span>
      <span class="text-xs text-gray-800">チェック項目5の内容がここに入ります</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">6</span>
      <span class="text-xs text-gray-800">チェック項目6の内容がここに入ります</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">7</span>
      <span class="text-xs text-gray-800">チェック項目7の内容がここに入ります</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">8</span>
      <span class="text-xs text-gray-800">チェック項目8の内容がここに入ります</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
</div>
<p class="text-3xs text-gray-500 mt-2 text-center">X個以上：上級者 ／ X〜X個：中級者 ／ 0〜X個：初心者</p>

---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  4択クイズ問題スライド

  タイトルと説明文、4つの選択肢を縦に並べて表示するスライド。
  回答発表前のクイズ出題用。

  JSON構造の例:
  {
    "type": "quiz-question",
    "data": {
      "title": "Q1. 質問文がここに入ります",
      "description": "次の4つの選択肢から正しいものを選んでください。",
      "options": [
        { "label": "A", "text": "選択肢A" },
        { "label": "B", "text": "選択肢B" },
        { "label": "C", "text": "選択肢C" },
        { "label": "D", "text": "選択肢D" }
      ]
    }
  }

  descriptionはオプション
-->

<h2 class="text-lg font-bold text-gray-800 mb-1">Q1. 質問文がここに入ります</h2>
<p class="text-xs text-gray-600 mb-2">次の4つの選択肢から正しいものを選んでください。</p>
<div class="flex flex-col gap-2 mt-2">
  <div class="flex items-center gap-2 p-2 bg-white border border-gray-300 rounded-lg">
    <div class="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
      <span class="text-sm font-bold text-gray-700">A</span>
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-gray-800">選択肢A</p>
    </div>
  </div>
  <div class="flex items-center gap-2 p-2 bg-white border border-gray-300 rounded-lg">
    <div class="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
      <span class="text-sm font-bold text-gray-700">B</span>
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-gray-800">選択肢B</p>
    </div>
  </div>
  <div class="flex items-center gap-2 p-2 bg-white border border-gray-300 rounded-lg">
    <div class="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
      <span class="text-sm font-bold text-gray-700">C</span>
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-gray-800">選択肢C</p>
    </div>
  </div>
  <div class="flex items-center gap-2 p-2 bg-white border border-gray-300 rounded-lg">
    <div class="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
      <span class="text-sm font-bold text-gray-700">D</span>
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-gray-800">選択肢D</p>
    </div>
  </div>
</div>

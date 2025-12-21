---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  4択クイズ回答スライド

  クイズの正解を発表するスライド。
  正解の選択肢は緑色でハイライト、不正解はグレーアウト。
  マル・バツアイコンで正解/不正解を視覚的に表示。

  JSON構造の例:
  {
    "type": "quiz-answer",
    "data": {
      "title": "Q1. 質問文がここに入ります",
      "description": "正解発表",
      "options": [
        { "label": "A", "text": "選択肢A", "correct": false },
        { "label": "B", "text": "正解の選択肢", "correct": true },
        { "label": "C", "text": "選択肢C", "correct": false },
        { "label": "D", "text": "選択肢D", "correct": false }
      ],
      "explanation": "解説テキストがここに入ります。"
    }
  }

  description, explanationはオプション
-->

<h2 class="text-lg font-bold text-gray-800 mb-1">Q1. 質問文がここに入ります</h2>
<p class="text-xs text-gray-600 mb-2">正解発表</p>
<div class="flex flex-col gap-2 mt-2">
  <div class="flex items-center gap-2 p-2 bg-gray-50 border border-gray-200 rounded-lg">
    <div class="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
      <span class="text-sm font-bold text-gray-600">A</span>
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-gray-500">選択肢A</p>
    </div>
    <div class="flex-shrink-0">
      <i class="fa-solid fa-circle-xmark fa-lg text-gray-300"></i>
    </div>
  </div>
  <div class="flex items-center gap-2 p-2 bg-green-50 border-2 border-green-500 rounded-lg">
    <div class="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
      <span class="text-sm font-bold text-white">B</span>
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-green-800">正解の選択肢</p>
    </div>
    <div class="flex-shrink-0">
      <i class="fa-solid fa-circle-check fa-lg text-green-500"></i>
    </div>
  </div>
  <div class="flex items-center gap-2 p-2 bg-gray-50 border border-gray-200 rounded-lg">
    <div class="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
      <span class="text-sm font-bold text-gray-600">C</span>
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-gray-500">選択肢C</p>
    </div>
    <div class="flex-shrink-0">
      <i class="fa-solid fa-circle-xmark fa-lg text-gray-300"></i>
    </div>
  </div>
  <div class="flex items-center gap-2 p-2 bg-gray-50 border border-gray-200 rounded-lg">
    <div class="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
      <span class="text-sm font-bold text-gray-600">D</span>
    </div>
    <div class="flex-1">
      <p class="text-sm font-medium text-gray-500">選択肢D</p>
    </div>
    <div class="flex-shrink-0">
      <i class="fa-solid fa-circle-xmark fa-lg text-gray-300"></i>
    </div>
  </div>
</div>
<div class="mt-2 p-2 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
  <p class="text-2xs text-blue-700"><i class="fa-solid fa-lightbulb mr-1 text-blue-600"></i><span class="font-semibold">解説:</span> 解説テキストがここに入ります。正解についての補足情報を記載します。</p>
</div>

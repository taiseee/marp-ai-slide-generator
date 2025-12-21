---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  1問1答 質問スライド

  質問だけを大きく中央に表示するシンプルなスライド。
  クイズや振り返り、考えさせる場面で使用。

  JSON構造の例:
  {
    "type": "quiz-single-question",
    "data": {
      "label": "Q1",
      "question": "質問文がここに入ります",
      "hint": "ヒント: ヒントテキストがここに入ります"
    }
  }

  label, hintはオプション
-->

<div class="h-full flex flex-col justify-center items-center text-center px-12">
<p class="text-sm font-bold text-blue-600 mb-2">Q1</p>
<h2 class="text-3xl font-bold text-gray-800 leading-relaxed">質問文がここに入ります</h2>
<p class="text-base text-gray-500 mt-6">ヒント: ヒントテキストがここに入ります</p>
</div>

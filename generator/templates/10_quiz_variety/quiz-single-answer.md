---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  1問1答 回答スライド

  回答だけを大きく中央に表示するシンプルなスライド。
  質問スライドの後に使用。

  JSON構造の例:
  {
    "type": "quiz-single-answer",
    "data": {
      "label": "A1",
      "answer": "回答テキスト",
      "explanation": "解説テキストがここに入ります"
    }
  }

  label, explanationはオプション
-->

<div class="h-full flex flex-col justify-center items-center text-center px-12">
<p class="text-sm font-bold text-green-600 mb-2">A1</p>
<h2 class="text-3xl font-bold text-green-700 leading-relaxed">回答テキスト</h2>
<p class="text-base text-gray-600 mt-6">解説テキストがここに入ります</p>
</div>

---
marp: true
theme: deskrex
size: 16:9
paginate: false
---

<!--
  ニュース斬りスライド

  粗品の「ただぁ！」スタイル。
  白背景に赤い太字を下からドーンと表示。
  シンプルに1フレーズで斬る。

  JSON構造の例:
  {
    "type": "news-commentary",
    "data": {
      "topText": "トップテキストがここに入ります",
      "text": "コメントテキスト"
    }
  }

  使い方: テンポよくめくって斬る
-->

<!-- パターン1: シンプルなコメント -->
<div class="h-full flex flex-col justify-end items-center pb-16 px-12">
<h2 class="text-4xl font-black text-red-600 leading-tight text-center">コメントテキスト</h2>
</div>

---

<!-- パターン2: トップテキスト付き -->
<div class="h-full flex flex-col justify-end items-center pb-16 px-12">
<div class="absolute top-4 left-0 right-0 text-center">
  <span class="text-sm font-bold text-white bg-gray-900 px-4 py-1 rounded">お題テキストがここに入ります</span>
</div>
<h2 class="text-4xl font-black text-red-600 leading-tight text-center">コメントテキスト</h2>
</div>

---

<!-- パターン3: コメント例1 -->
<div class="h-full flex flex-col justify-end items-center pb-16 px-12">
<div class="absolute top-4 left-0 right-0 text-center">
  <span class="text-sm font-bold text-white bg-gray-900 px-4 py-1 rounded">お題テキスト</span>
</div>
<h2 class="text-4xl font-black text-red-600 leading-tight text-center">コメント例1</h2>
</div>

---

<!-- パターン4: 2行のコメント -->
<div class="h-full flex flex-col justify-end items-center pb-16 px-12">
<div class="absolute top-4 left-0 right-0 text-center">
  <span class="text-sm font-bold text-white bg-gray-900 px-4 py-1 rounded">お題テキスト</span>
</div>
<h2 class="text-4xl font-black text-red-600 leading-tight text-center">コメントテキストが<br/>ここに入ります</h2>
</div>

---

<!-- パターン5: シンプルなコメント -->
<div class="h-full flex flex-col justify-end items-center pb-16 px-12">
<h2 class="text-4xl font-black text-red-600 leading-tight text-center">コメント例2</h2>
</div>

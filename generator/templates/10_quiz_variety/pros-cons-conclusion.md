---
marp: true
theme: deskrex
size: 16:9
paginate: false
---

<!--
  1人賛否：結論スライド

  賛否の議論を経た後の結論・第三の視点を表示。
  緑（結論）、グレー（第三の視点）などで使い分け。

  JSON構造の例:
  {
    "type": "pros-cons-conclusion",
    "data": {
      "label": "結論",
      "title": "結論のタイトルがここに入ります",
      "content": "結論の説明文がここに入ります。議論を踏まえた結論や第三の視点を記載します。",
      "color": "green"
    }
  }

  colorオプション: green（結論）, gray（第三の視点）, blue, etc.
-->

<div class="h-full flex flex-col justify-center items-center bg-green-50 px-12">
<span class="text-sm font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full mb-4">結論</span>
<h2 class="text-2xl font-bold text-green-800 text-center mb-4">結論のタイトルがここに入ります</h2>
<p class="text-base text-gray-600 text-center">結論の説明文がここに入ります。<br/>議論を踏まえた結論や第三の視点を記載します。</p>
</div>

---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
style: |
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---

<!--
  コアから項目へのフロースライド

  中央の円形コア要素から、矢印を経由して複数の項目ボックスに展開するレイアウト。
  コンセプトや中心概念から派生する要素を視覚的に表現する際に最適。

  JSON構造の例:
  {
    "type": "core-to-items-flow",
    "data": {
      "title": "スライドタイトル",
      "description": "説明文（省略可）",
      "core": {
        "titleLine1": "コア要素の",
        "titleLine2": "タイトル",
        "subtitleLine1": "サブタイトル1行目",
        "subtitleLine2": "サブタイトル2行目"
      },
      "items": [
        {
          "label": "A",
          "title": "項目タイトル",
          "description": "項目の説明文"
        }
      ]
    }
  }
-->

<!-- パターン1: 3項目の基本レイアウト -->
<div>
  <div class="mb-4">
    <h2 class="text-2xl font-bold text-gray-800">スライドタイトル</h2>
    <p class="text-sm text-gray-600 mt-2">説明文がここに入ります。</p>
  </div>
  <div class="flex items-center justify-center">
    <!-- 左側の中央コア -->
    <div class="bg-gray-600 text-white p-6 rounded-full flex items-center justify-center shrink-0 w-44 h-44 aspect-square ml-16">
      <div class="text-center">
        <div class="text-lg font-bold mb-1">コア要素の</div>
        <div class="text-lg font-bold mb-1">タイトル</div>
        <div class="text-xs">サブタイトル</div>
        <div class="text-xs">1行目・2行目</div>
      </div>
    </div>
    <!-- 矢印 -->
    <div class="flex flex-col items-center mx-8">
      <div class="text-3xl text-gray-400 mb-2">→</div>
    </div>
    <!-- 右側の項目ボックス -->
    <div class="flex flex-col space-y-4">
      <div class="bg-gray-50 p-3 rounded-lg border-2 border-gray-400 flex items-center gap-2 w-full">
        <div class="bg-gray-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0">A</div>
        <div>
          <div class="text-xs font-bold text-gray-800">項目Aタイトル</div>
          <div class="text-3xs text-gray-600">項目Aの説明文がここに入ります</div>
        </div>
      </div>
      <div class="bg-gray-50 p-3 rounded-lg border-2 border-gray-400 flex items-center gap-2 w-full">
        <div class="bg-gray-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0">B</div>
        <div>
          <div class="text-xs font-bold text-gray-800">項目Bタイトル</div>
          <div class="text-3xs text-gray-600">項目Bの説明文がここに入ります</div>
        </div>
      </div>
      <div class="bg-gray-50 p-3 rounded-lg border-2 border-gray-400 flex items-center gap-2 w-full">
        <div class="bg-gray-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0">C</div>
        <div>
          <div class="text-xs font-bold text-gray-800">項目Cタイトル</div>
          <div class="text-3xs text-gray-600">項目Cの説明文がここに入ります</div>
        </div>
      </div>
    </div>
  </div>
</div>

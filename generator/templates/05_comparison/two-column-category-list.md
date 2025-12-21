---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  2カラムカテゴリリストコンポーネント
  左右2つのカテゴリに分けて、それぞれ複数のセクションとリスト項目を表示
  中央に区切り記号（×, +, & など）を配置可能

  特徴:
  - セクション数は動的（1個でも複数でも可）
  - 各セクション内の項目数も動的
  - カテゴリごとに色を指定可能（省略時: 左=blue, 右=green）
  - 区切り記号は省略可能

  JSON構造の例:
  {
    "type": "two-column-category-list",
    "data": {
      "title": "タイトル",
      "leftCategory": {
        "name": "左カテゴリ名",
        "color": "blue",
        "sections": [
          {
            "title": "セクション1",
            "items": ["項目1", "項目2", "項目3"]
          },
          {
            "title": "セクション2",
            "items": ["項目1", "項目2"]
          }
        ]
      },
      "rightCategory": {
        "name": "右カテゴリ名",
        "color": "green",
        "sections": [
          {
            "title": "セクション1",
            "items": ["項目1", "項目2"]
          },
          {
            "title": "セクション2",
            "items": ["項目1", "項目2"]
          }
        ]
      },
      "dividerSymbol": "×"
    }
  }

  利用可能な色:
  - blue, green, red, yellow, purple, pink, indigo, gray, orange, teal, cyan
-->

<!-- 2カラムカテゴリリスト -->
<div class="h-full">
  <h2 class="text-2xl font-bold text-gray-800 mb-4">タイトル</h2>
  <div class="flex gap-6">
    <!-- 左側カテゴリ -->
    <div class="flex-1">
      <div class="flex items-center gap-3 mb-3">
        <span class="font-bold text-base text-gray-800">カテゴリA</span>
      </div>
      <!-- セクション1 -->
      <div class="mb-3">
        <p class="text-xs font-bold text-gray-800 border-b-2 border-blue-500 pb-1 mb-2 inline-block">セクション1</p>
        <ul class="text-3xs text-gray-700 space-y-1">
          <li class="flex items-start gap-2">
            <span class="text-blue-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-blue-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-blue-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
        </ul>
      </div>
      <!-- セクション2 -->
      <div>
        <p class="text-xs font-bold text-gray-800 border-b-2 border-blue-500 pb-1 mb-2 inline-block">セクション2</p>
        <ul class="text-3xs text-gray-700 space-y-1">
          <li class="flex items-start gap-2">
            <span class="text-blue-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-blue-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
        </ul>
      </div>
    </div>
    <!-- 中央の区切り -->
    <div class="flex flex-col justify-center">
      <span class="text-2xl text-gray-300 font-bold">×</span>
    </div>
    <!-- 右側カテゴリ -->
    <div class="flex-1">
      <div class="flex items-center gap-3 mb-3">
        <span class="font-bold text-base text-green-700">カテゴリB</span>
      </div>
      <!-- セクション1 -->
      <div class="mb-2">
        <p class="text-xs font-bold text-gray-800 border-b-2 border-green-500 pb-1 mb-1 inline-block">セクション1</p>
        <ul class="text-3xs text-gray-700 space-y-0">
          <li class="flex items-start gap-2">
            <span class="text-green-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-green-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
        </ul>
      </div>
      <!-- セクション2 -->
      <div class="mb-2">
        <p class="text-xs font-bold text-gray-800 border-b-2 border-green-500 pb-1 mb-1 inline-block">セクション2</p>
        <ul class="text-3xs text-gray-700 space-y-0">
          <li class="flex items-start gap-2">
            <span class="text-green-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-green-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
        </ul>
      </div>
      <!-- セクション3 -->
      <div class="mb-2">
        <p class="text-xs font-bold text-gray-800 border-b-2 border-green-500 pb-1 mb-1 inline-block">セクション3</p>
        <ul class="text-3xs text-gray-700 space-y-0">
          <li class="flex items-start gap-2">
            <span class="text-green-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-green-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
        </ul>
      </div>
      <!-- セクション4 -->
      <div>
        <p class="text-xs font-bold text-gray-800 border-b-2 border-green-500 pb-1 mb-1 inline-block">セクション4</p>
        <ul class="text-3xs text-gray-700 space-y-0">
          <li class="flex items-start gap-2">
            <span class="text-green-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-green-500">●</span>
            <span>項目の説明テキストが入ります</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>

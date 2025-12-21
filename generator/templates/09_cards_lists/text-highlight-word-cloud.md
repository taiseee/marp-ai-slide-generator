---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: ""
footer: ""
---

<!--
  ワードクラウド風テキスト（キーワード強調）
  背景画像にキーワードを散りばめて表示

  JSON構造の例:
  {
    "type": "text-highlight-word-cloud",
    "data": {
      "backgroundImage": "path/to/background.jpg",
      "keywords": [
        { "text": "キーワード1", "size": "sm", "color": "white" },
        { "text": "キーワード2", "size": "sm", "color": "white" },
        { "text": "重要キーワードA", "size": "2xl", "color": "blue", "bold": true },
        { "text": "キーワード3", "size": "base", "color": "white" },
        { "text": "キーワード4", "size": "xs", "color": "gray" },
        { "text": "キーワード5", "size": "base", "color": "white" },
        { "text": "キーワード6", "size": "lg", "color": "white" },
        { "text": "強調キーワード", "size": "3xl", "color": "blue", "bold": true },
        { "text": "キーワード7", "size": "sm", "color": "white" },
        { "text": "比較対象は「X倍」", "size": "xl", "color": "blue" },
        { "text": "\"重要キーワードB\"の価値", "size": "2xl", "color": "blue", "bold": true }
      ],
      "footnote": "補足説明テキストがここに入ります。"
    }
  }
-->

<div class="h-full relative">
  <!-- 背景プレースホルダー -->
  <div class="absolute inset-0 bg-gray-100 flex items-center justify-center">
    <span class="text-gray-400 text-lg">背景画像（工場・製造現場など）</span>
  </div>
  <!-- ライトオーバーレイ -->
  <div class="absolute inset-0 bg-white/70"></div>
  <!-- キーワード配置 -->
  <div class="relative h-full flex flex-col justify-center px-8 py-4">
    <!-- 1段目 -->
    <div class="flex items-baseline justify-between mb-1">
      <span class="text-gray-700 text-base">キーワード1</span>
      <span class="text-gray-700 text-base">キーワード2</span>
    </div>
    <!-- 2段目 -->
    <div class="flex items-baseline justify-between mb-1">
      <span class="text-blue-600 text-4xl font-bold">重要キーワードA</span>
      <span class="text-gray-700 text-lg">キーワード3</span>
      <span class="text-gray-500 text-xs">キーワード4</span>
    </div>
    <!-- 3段目 -->
    <div class="flex items-baseline justify-around mb-1">
      <span class="text-gray-700 text-lg">キーワード5</span>
      <span class="text-gray-800 text-2xl">キーワード6</span>
      <span class="text-blue-600 text-6xl font-bold">強調キーワード</span>
    </div>
    <!-- 4段目 -->
    <div class="flex items-baseline justify-start mb-2">
      <span class="text-gray-700 text-base">キーワード7</span>
    </div>
    <!-- 5段目（強調メッセージ） -->
    <div class="flex items-baseline justify-center mb-2">
      <span class="text-gray-800 text-xl">比較対象は</span>
      <span class="text-blue-600 text-3xl font-bold">「X倍」</span>
    </div>
    <!-- 6段目（大きな強調） -->
    <div class="flex items-baseline justify-center mb-4">
      <span class="text-blue-600 text-4xl font-bold">"重要キーワードB"</span>
      <span class="text-gray-800 text-3xl">の価値</span>
    </div>
  </div>
</div>

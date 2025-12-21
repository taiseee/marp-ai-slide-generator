---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります"
footer: "@deskrex.ai"
---
<!--
  ステップタイムライン（可変ステップ数）
  steps配列で2〜5程度のステップを横並びで表示

  JSON構造の例:
  {
    "type": "step-timeline",
    "data": {
      "title": "ご利用の流れ",
      "description": "ステップの説明文をここに記載します。",
      "steps": [
        {
          "title": "ステップ1",
          "subtitle": "サブタイトル1",
          "price": "¥X,XXX〜",
          "subPrice": "年払い: ¥XX,XXX〜（XX%OFF）",
          "note": "補足説明がここに入ります"
        },
        {
          "title": "ステップ2",
          "subtitle": "サブタイトル2",
          "price": "¥X,XXX〜",
          "note": "補足説明がここに入ります"
        }
      ]
    }
  }
-->
<!-- パターン1: 2ステップ料金 -->
<div class="flex flex-col h-full">
  <h1 class="text-2xl font-bold text-gray-800 mb-2">ご利用の流れ</h1>
  <p class="text-xs text-gray-500 mb-8">ステップの説明文をここに記載します。</p>
  <!-- タイムライン -->
  <div class="flex-1 flex items-center px-12">
    <div class="w-full relative">
      <!-- ライン -->
      <div class="absolute top-6 left-0 right-0 h-1 bg-gray-200 rounded"></div>
      <!-- ステップ -->
      <div class="flex relative gap-4">
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">1</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">ステップ1</div>
            <div class="text-xs text-gray-500 mt-1">サブタイトル1</div>
            <div class="text-lg font-bold text-gray-900 mt-2">¥X,XXX〜</div>
            <div class="text-3xs text-gray-400">年払い: ¥XX,XXX〜（XX%OFF）</div>
            <div class="text-3xs text-gray-400 mt-1">補足説明がここに入ります</div>
          </div>
        </div>
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">2</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">ステップ2</div>
            <div class="text-xs text-gray-500 mt-1">サブタイトル2</div>
            <div class="text-lg font-bold text-gray-900 mt-2">¥X,XXX〜</div>
            <div class="text-3xs text-gray-400 mt-1">補足説明がここに入ります</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

---
<!-- パターン2: 4ステップ導入フロー -->
<div class="flex flex-col h-full">
  <h1 class="text-2xl font-bold text-gray-800 mb-2">導入ステップ</h1>
  <p class="text-xs text-gray-500 mb-8">最短4週間の導入スケジュール</p>
  <!-- タイムライン -->
  <div class="flex-1 flex items-center px-10">
    <div class="w-full relative">
      <!-- ライン -->
      <div class="absolute top-6 left-0 right-0 h-1 bg-gray-200 rounded"></div>
      <!-- ステップ -->
      <div class="flex relative gap-3">
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">1</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">キックオフ</div>
            <div class="text-xs text-gray-500 mt-1">要件確認</div>
            <div class="text-3xs text-gray-400 mt-1">W1</div>
          </div>
        </div>
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">2</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">設計</div>
            <div class="text-xs text-gray-500 mt-1">構成策定</div>
            <div class="text-3xs text-gray-400 mt-1">W2</div>
          </div>
        </div>
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">3</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">構築</div>
            <div class="text-xs text-gray-500 mt-1">初期実装</div>
            <div class="text-3xs text-gray-400 mt-1">W3</div>
          </div>
        </div>
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">4</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">検証</div>
            <div class="text-xs text-gray-500 mt-1">運用準備</div>
            <div class="text-3xs text-gray-400 mt-1">W4</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

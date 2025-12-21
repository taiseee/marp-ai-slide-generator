---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります"
footer: "@deskrex.ai"
---
<!--
  料金プラン組み合わせコンポーネント
  2つのプランを組み合わせて合計金額を表示するレイアウト

  JSON構造の例:
  {
    "type": "pricing-combo",
    "data": {
      "title": "料金プラン（税抜）",
      "description": "プランの説明文をここに記載します。",
      "leftPlan": {
        "label": "基本プラン",
        "name": "プラン名A",
        "price": "¥6,000",
        "priceUnit": "/月",
        "subPrice": "年払い: ¥64,800/年（10%OFF）",
        "features": ["機能1", "機能2", "機能3"]
      },
      "rightPlan": {
        "label": "オプション",
        "name": "プラン名B",
        "price": "¥48,000",
        "priceUnit": "/月",
        "subPrice": "2ヶ月目以降は解除可能",
        "badge": "初月必須",
        "features": ["機能1", "機能2"]
      },
      "summary": {
        "primaryLabel": "初月お支払い",
        "primaryPrice": "¥54,000",
        "primarySubPrice": "年払い: ¥112,800（10%OFF）",
        "secondaryLabel": "2ヶ月目以降",
        "secondaryPrice": "¥6,000〜",
        "secondaryPriceUnit": "/月"
      }
    }
  }
-->
<!-- 料金プラン組み合わせスライド -->
<div class="flex flex-col h-full">
  <h1 class="text-2xl font-bold text-gray-800 mb-1">料金プラン（税抜）</h1>
  <p class="text-xs text-gray-500 mb-3">プランの説明文をここに記載します。</p>
  <!-- メインコンテンツ -->
  <div class="flex items-stretch justify-center gap-4">
    <!-- 左プラン -->
    <div class="bg-white border border-gray-200 rounded-lg p-5 w-52 shadow-sm">
      <div class="text-2xs text-gray-400 font-medium mb-1">基本プラン</div>
      <div class="text-base font-bold text-gray-800 mb-3">プラン名A</div>
      <div class="text-xl font-bold text-gray-900">¥X,XXX<span class="text-xs font-normal text-gray-500">/月</span></div>
      <div class="text-3xs text-gray-400 mb-2">年払い: ¥XX,XXX/年（XX%OFF）</div>
      <div class="border-t border-gray-100 py-1">
        <div class="text-3xs text-gray-600 space-y-1">
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能1</div>
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能2</div>
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能3</div>
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能4</div>
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能5</div>
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能6</div>
        </div>
      </div>
    </div>
    <!-- プラス記号 -->
    <div class="flex items-center text-2xl font-light text-gray-300">+</div>
    <!-- 右プラン -->
    <div class="bg-white border border-gray-200 rounded-lg p-5 w-52 shadow-sm relative">
      <div class="absolute -top-2 right-3 bg-blue-500 text-white text-3xs px-2 py-0.5 rounded font-medium">バッジ</div>
      <div class="text-2xs text-gray-400 font-medium mb-1">オプション</div>
      <div class="text-base font-bold text-gray-800 mb-3">プラン名B</div>
      <div class="text-xl font-bold text-gray-900">¥XX,XXX<span class="text-xs font-normal text-gray-500">/月</span></div>
      <div class="text-3xs text-gray-400 mb-2">サブ価格の説明</div>
      <div class="border-t border-gray-100 py-1">
        <div class="text-3xs text-gray-600 space-y-1">
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能A</div>
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能B</div>
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能C</div>
          <div class="flex items-center gap-1"><i class="fa-solid fa-check text-blue-500 fa-xs"></i>機能D</div>
        </div>
      </div>
    </div>
    <!-- イコール記号 -->
    <div class="flex items-center text-2xl font-light text-gray-300">=</div>
    <!-- 料金まとめ -->
    <div class="bg-gray-900 rounded-lg p-5 w-48 flex flex-col justify-center text-center shadow-sm">
      <div class="text-2xs text-gray-400 mb-1">初月お支払い</div>
      <div class="text-2xl font-bold text-white">¥XX,XXX</div>
      <div class="text-3xs text-gray-500 mt-1">年払い: ¥XXX,XXX（XX%OFF）</div>
      <div class="border-t border-gray-700 mt-3 py-1">
        <div class="text-3xs text-gray-400 mb-1">2ヶ月目以降</div>
        <div class="text-sm font-bold text-white">¥X,XXX〜<span class="text-3xs font-normal text-gray-400">/月</span></div>
      </div>
    </div>
  </div>
</div>

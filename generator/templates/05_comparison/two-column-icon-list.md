---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  2カラム アイコン付きリスト

  JSON構造の例:
  {
    "type": "two-column-icon-list",
    "data": {
      "title": "スライドタイトル",
      "description": "説明文がここに入ります",
      "leftItems": [
        { "icon": "icon-name", "title": "項目タイトル1", "text": "項目の説明文" },
        { "icon": "icon-name", "title": "項目タイトル2", "text": "項目の説明文" }
      ],
      "rightItems": [
        { "icon": "icon-name", "title": "項目タイトル1", "text": "項目の説明文" },
        { "icon": "icon-name", "title": "項目タイトル2", "text": "項目の説明文" }
      ]
    }
  }
-->

<div class="h-screen">
  <div class="mb-2">
    <h2 class="text-2xl font-bold text-gray-900">スライドタイトル</h2>
    <p class="text-base text-gray-700">説明文がここに入ります</p>
  </div>
  <div class="grid grid-cols-2 gap-6">
    <div class="space-y-2">
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <i class="fa-solid fa-infinity text-blue-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル1</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <i class="fa-solid fa-clock text-blue-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル2</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <i class="fa-solid fa-user-group text-blue-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル3</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <i class="fa-solid fa-bullseye text-blue-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル4</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <i class="fa-solid fa-robot text-blue-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル5</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
    </div>
    <div class="space-y-2">
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
          <i class="fa-solid fa-industry text-green-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル1</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
          <i class="fa-solid fa-tower-broadcast text-green-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル2</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
          <i class="fa-solid fa-network-wired text-green-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル3</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
          <i class="fa-solid fa-person-rays text-green-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル4</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
          <i class="fa-solid fa-brain text-green-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">項目タイトル5</div>
          <div class="text-3xs text-gray-600 leading-snug">項目の説明文</div>
        </div>
      </div>
    </div>
  </div>
</div>

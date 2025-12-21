---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---
<!--
  事例紹介スライド（左右分割レイアウト）

  左側にテキストコンテンツ（タイトル、タグ、課題、ソリューション、成果）、
  右側に画像を配置したケーススタディ用スライド。
  画像はスライドの縁まで覆うフルブリードレイアウト。

  使用クラス:
  - absolute + left-0/right-0/top-0/bottom-0: 画像をスライドの縁に配置

  注意: Marpでは<section>がposition: relativeになっているため、
  画像を縁に配置する際はrelativeで囲まずに直接absoluteを使用すること。

  JSON構造の例:
  {
    "type": "case-study-split",
    "data": {
      "title": "メインタイトル",
      "subtitle": "サブタイトル説明文",
      "tags": ["タグ1", "タグ2"],
      "challenge": {
        "title": "課題",
        "content": "課題の詳細説明"
      },
      "solution": {
        "title": "ソリューション",
        "lead": "リード文",
        "items": [
          { "text": "項目1", "highlight": "ハイライト部分" },
          { "text": "項目2" }
        ]
      },
      "results": {
        "title": "成果",
        "metrics": [
          { "value": "約3000件", "unit": "/月", "description": "説明文" },
          { "value": "約250時間", "unit": "/月", "label": "ラベル" }
        ]
      },
      "image": {
        "src": "画像パス",
        "alt": "画像説明"
      },
      "imagePosition": "right",
      "accentColor": "amber"
    }
  }

  パラメータ:
  - imagePosition: "left" または "right"（デフォルト: "right"）
  - accentColor: "amber", "blue", "green"（デフォルト: "amber"）
-->

<!-- 例1: 画像右配置（デフォルト） -->
<div class="w-3/5 pr-6">
  <h1 class="text-2xl font-bold text-gray-900 mb-1">[メインタイトル]</h1>
  <p class="text-xs text-gray-600 mb-2">[サブタイトル説明文がここに入ります]</p>
  <div class="flex gap-2 mb-3">
    <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-2xs">[タグ1]</span>
    <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-2xs">[タグ2]</span>
  </div>
  <div class="mb-3">
    <p class="text-xs font-bold text-gray-800 mb-1">課題</p>
    <p class="text-2xs text-gray-700 leading-relaxed">[課題の詳細説明文がここに入ります。背景や問題点を記載します。]</p>
  </div>
  <div class="grid grid-cols-2 gap-3">
    <div>
      <p class="text-xs font-bold text-gray-800 mb-1">ソリューション</p>
      <p class="text-2xs text-gray-700 mb-1">[リード文]</p>
      <ul class="text-2xs text-gray-700 space-y-0.5">
        <li>• [項目1の説明]<span class="text-amber-600 font-medium">[ハイライト]</span></li>
        <li>• [項目2の説明]</li>
        <li>• [項目3の説明]</li>
      </ul>
    </div>
    <div>
      <p class="text-xs font-bold text-gray-800 mb-1">成果</p>
      <div class="bg-amber-50 rounded p-2 mb-1 text-center">
        <p class="text-base font-bold text-amber-700">[約3000件]<span class="text-2xs">/月</span></p>
        <p class="text-3xs text-gray-600">[成果の説明]</p>
      </div>
      <div class="grid grid-cols-2 gap-1">
        <div class="bg-amber-50 rounded p-1.5 text-center">
          <p class="text-3xs text-gray-600">[ラベル]</p>
          <p class="text-2xs font-bold text-amber-700">[約250時間]<span class="text-3xs">/月</span></p>
        </div>
        <div class="bg-amber-50 rounded p-1.5 text-center border border-amber-200">
          <p class="text-3xs text-gray-600">[ラベル]</p>
          <p class="text-2xs font-bold text-amber-700">[成果指標]</p>
        </div>
      </div>
    </div>
  </div>
</div>
<div class="absolute right-0 top-0 bottom-0 w-2/5">
  <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800" alt="事例画像" class="w-full h-full object-cover">
</div>

---

<!-- 例2: 画像左配置 -->
<div class="absolute left-0 top-0 bottom-0 w-2/5">
  <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800" alt="事例画像" class="w-full h-full object-cover">
</div>
<div class="flex w-full">
  <div class="w-2/5"></div>
  <div class="w-3/5 px-10 flex flex-col justify-center">
    <h1 class="text-2xl font-bold text-gray-900 mb-1">[メインタイトル]</h1>
    <p class="text-xs text-gray-600 mb-2">[サブタイトル説明文]</p>
    <div class="flex gap-2 mb-3">
      <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-2xs">[タグ1]</span>
      <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-2xs">[タグ2]</span>
    </div>
    <div class="mb-3">
      <p class="text-xs font-bold text-gray-800 mb-1">課題</p>
      <p class="text-2xs text-gray-700 leading-relaxed">[課題の詳細説明文]</p>
    </div>
    <div class="grid grid-cols-[60%_40%] gap-4">
      <div>
        <p class="text-xs font-bold text-gray-800 mb-1">ソリューション</p>
        <ul class="text-2xs text-gray-700 space-y-0.5">
          <li>• [項目1]</li>
          <li>• [項目2]</li>
        </ul>
      </div>
      <div>
        <p class="text-xs font-bold text-gray-800 mb-1">成果</p>
        <div class="bg-blue-50 rounded p-2 text-center">
          <p class="text-base font-bold text-blue-700">[成果指標]</p>
          <p class="text-3xs text-gray-600">[説明]</p>
        </div>
      </div>
    </div>
  </div>
</div>

---

<!-- 例3: 緑アクセントカラー -->
<div class="w-3/5 pr-6">
  <h1 class="text-2xl font-bold text-gray-900 mb-1">[メインタイトル]</h1>
  <p class="text-xs text-gray-600 mb-2">[詳細なサブタイトル説明文。テキストエリアが広いので詳しく記載可能です。]</p>
  <div class="flex gap-2 mb-3">
    <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-2xs">[タグ1]</span>
    <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-2xs">[タグ2]</span>
    <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-2xs">[タグ3]</span>
  </div>
  <div class="mb-3">
    <p class="text-xs font-bold text-gray-800 mb-1">課題</p>
    <p class="text-2xs text-gray-700 leading-relaxed">[課題の詳細説明文。テキストエリアが広いため、背景、問題点、影響などを詳しく記載できます。]</p>
  </div>
  <div class="grid grid-cols-2 gap-3">
    <div>
      <p class="text-xs font-bold text-gray-800 mb-1">ソリューション</p>
      <p class="text-2xs text-gray-700 mb-1">[リード文]</p>
      <ul class="text-2xs text-gray-700 space-y-0.5">
        <li>• [項目1の詳細説明]<span class="text-green-600 font-medium">[ハイライト]</span></li>
        <li>• [項目2の詳細説明]</li>
        <li>• [項目3の詳細説明]</li>
      </ul>
    </div>
    <div>
      <p class="text-xs font-bold text-gray-800 mb-1">成果</p>
      <div class="bg-green-50 rounded p-2 mb-1 text-center">
        <p class="text-base font-bold text-green-700">[主要成果指標]</p>
        <p class="text-3xs text-gray-600">[説明]</p>
      </div>
      <div class="grid grid-cols-2 gap-1">
        <div class="bg-green-50 rounded p-1.5 text-center">
          <p class="text-2xs font-bold text-green-700">[指標1]</p>
        </div>
        <div class="bg-green-50 rounded p-1.5 text-center">
          <p class="text-2xs font-bold text-green-700">[指標2]</p>
        </div>
      </div>
    </div>
  </div>
</div>
<div class="absolute right-0 top-0 bottom-0 w-2/5">
  <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800" alt="事例画像" class="w-full h-full object-cover">
</div>

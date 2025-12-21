---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  詳細なビジネスフロー（複数ステークホルダー）
  自社→パートナー→エンドユーザーの3者間フロー

  JSON構造の例:
  {
    "type": "business-model-flow-multi-stakeholder",
    "data": {
      "title": "ビジネスモデル概要",
      "company": {
        "icon": "industry",
        "name": "自社",
        "role": "製造・開発"
      },
      "flow1": {
        "toLabel": "製品提供",
        "fromLabel": "売上"
      },
      "partner": {
        "icon": "handshake",
        "name": "パートナー",
        "role": "販売・導入支援"
      },
      "flow2": {
        "toLabel": "サービス",
        "fromLabel": "利用料"
      },
      "endUser": {
        "icon": "users",
        "name": "エンドユーザー",
        "role": "対象顧客層"
      },
      "note": "補足説明がここに入ります"
    }
  }
-->

<div class="h-full">
  <h2 class="text-xl font-bold text-gray-800 text-center mb-4">ビジネスモデル概要</h2>
  <div class="flex items-center justify-center gap-4">
    <!-- 自社 -->
    <div class="bg-blue-50 border-2 border-blue-500 rounded-xl p-4 text-center w-40">
      <i class="fa-solid fa-industry text-4xl text-blue-500 mb-2"></i>
      <p class="text-sm font-bold text-gray-800">自社</p>
      <p class="text-xs text-gray-600">製造・開発</p>
    </div>
    <!-- フロー1 -->
    <div class="flex flex-col items-center">
      <div class="flex items-center gap-1">
        <span class="text-xs text-gray-500">製品提供</span>
        <i class="fa-solid fa-arrow-right text-blue-500"></i>
      </div>
      <div class="flex items-center gap-1 mt-1">
        <i class="fa-solid fa-arrow-left text-green-500"></i>
        <span class="text-xs text-gray-500">売上</span>
      </div>
    </div>
    <!-- パートナー -->
    <div class="bg-gray-50 border border-gray-300 rounded-xl p-4 text-center w-40">
      <i class="fa-solid fa-handshake text-4xl text-gray-500 mb-2"></i>
      <p class="text-sm font-bold text-gray-800">パートナー</p>
      <p class="text-xs text-gray-600">販売・導入支援</p>
    </div>
    <!-- フロー2 -->
    <div class="flex flex-col items-center">
      <div class="flex items-center gap-1">
        <span class="text-xs text-gray-500">サービス</span>
        <i class="fa-solid fa-arrow-right text-blue-500"></i>
      </div>
      <div class="flex items-center gap-1 mt-1">
        <i class="fa-solid fa-arrow-left text-green-500"></i>
        <span class="text-xs text-gray-500">利用料</span>
      </div>
    </div>
    <!-- エンドユーザー -->
    <div class="bg-green-50 border-2 border-green-500 rounded-xl p-4 text-center w-40">
      <i class="fa-solid fa-users text-4xl text-green-500 mb-2"></i>
      <p class="text-sm font-bold text-gray-800">エンドユーザー</p>
      <p class="text-xs text-gray-600">対象顧客層</p>
    </div>
  </div>
  <!-- 補足情報 -->
  <div class="mt-6 bg-gray-50 rounded-lg p-4">
    <p class="text-sm text-gray-700 text-center">
      <i class="fa-solid fa-lightbulb text-yellow-500 mr-2"></i>
      補足説明がここに入ります
    </p>
  </div>
</div>

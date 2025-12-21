---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  3列統計情報スライド（アイコン付きカード）
  アイコン、数値、増減率を含むKPIカードレイアウト

  JSON構造の例:
  {
    "type": "three-stat-columns-icon-cards",
    "data": {
      "title": "主要KPI",
      "stats": [
        {
          "icon": "users",
          "iconColor": "blue",
          "label": "顧客数",
          "value": "250",
          "unit": "社",
          "change": "+30%",
          "changeLabel": "前年比"
        },
        {
          "icon": "yen-sign",
          "iconColor": "yellow",
          "label": "売上",
          "value": "12",
          "unit": "億円",
          "change": "+45%",
          "changeLabel": "前年比"
        },
        {
          "icon": "box",
          "iconColor": "green",
          "label": "出荷数",
          "value": "1.2",
          "unit": "M件",
          "change": "+60%",
          "changeLabel": "前年比"
        }
      ]
    }
  }
-->

<div class="h-full">
  <h2 class="text-xl font-bold text-gray-800 text-center mb-6">主要KPI</h2>
  <div class="flex gap-6 justify-center">
    <!-- 統計1 -->
    <div class="w-64 bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
      <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fa-solid fa-users text-blue-500 text-2xl"></i>
      </div>
      <p class="text-sm text-gray-600 mb-2">顧客数</p>
      <p class="text-4xl font-bold text-gray-800">XXX<span class="text-lg text-blue-500">社</span></p>
      <p class="text-xs text-green-500 mt-2"><i class="fa-solid fa-arrow-up mr-1"></i>前年比 +XX%</p>
    </div>
    <!-- 統計2 -->
    <div class="w-64 bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
      <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fa-solid fa-yen-sign text-yellow-500 text-2xl"></i>
      </div>
      <p class="text-sm text-gray-600 mb-2">売上</p>
      <p class="text-4xl font-bold text-gray-800">XX<span class="text-lg text-blue-500">億円</span></p>
      <p class="text-xs text-green-500 mt-2"><i class="fa-solid fa-arrow-up mr-1"></i>前年比 +XX%</p>
    </div>
    <!-- 統計3 -->
    <div class="w-64 bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
      <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fa-solid fa-box text-green-500 text-2xl"></i>
      </div>
      <p class="text-sm text-gray-600 mb-2">出荷数</p>
      <p class="text-4xl font-bold text-gray-800">X.X<span class="text-lg text-blue-500">M件</span></p>
      <p class="text-xs text-green-500 mt-2"><i class="fa-solid fa-arrow-up mr-1"></i>前年比 +XX%</p>
    </div>
  </div>
</div>

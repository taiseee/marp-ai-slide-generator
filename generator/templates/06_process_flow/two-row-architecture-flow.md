---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  2行アーキテクチャフロー

  左側にバッジ＋アイコンフロー、右側にタイトルと説明を配置。
  技術アーキテクチャや処理フローの比較に最適。

  JSON構造の例:
  {
    "type": "two-row-architecture-flow",
    "data": {
      "title": "2つのアプローチの比較",
      "description": "それぞれの特徴と処理フローを視覚化",
      "rows": [
        {
          "iconBgColor": "orange",
          "steps": [
            { "icon": "circle-nodes", "label": "ステップ1<br>(説明)" },
            { "icon": "wave-square", "label": "ステップ2<br>(説明)" },
            { "icon": "chart-line", "label": "ステップ3<br>(説明)" }
          ],
          "badge": "アプローチAの特徴",
          "badgeColor": "orange",
          "rowTitle": "アプローチA",
          "rowDescription": "アプローチAの詳細な説明文がここに入ります。"
        },
        {
          "iconBgColor": "blue",
          "steps": [
            { "icon": "layer-group", "label": "ステップ1" },
            { "icon": "network-wired", "label": "ステップ2" },
            { "icon": "forward", "label": "ステップ3" }
          ],
          "badge": "アプローチBの特徴",
          "badgeColor": "blue",
          "rowTitle": "アプローチB",
          "rowDescription": "アプローチBの詳細な説明文がここに入ります。"
        }
      ]
    }
  }
-->

<div class="flex flex-col gap-2">
  <div class="mb-1">
    <h2 class="text-2xl font-bold text-gray-800">2つのアプローチの比較</h2>
    <p class="text-sm text-gray-600">それぞれの特徴と処理フローを視覚化</p>
  </div>
  <div class="flex flex-col gap-3">
    <div class="flex items-stretch gap-4 bg-gray-50 rounded-lg p-3">
      <div class="flex flex-col items-center">
        <div class="bg-orange-600 text-white text-3xs px-2 py-1 rounded mb-2">
          アプローチAの特徴
        </div>
        <div class="flex items-center gap-1">
          <div class="flex flex-col items-center">
            <div class="w-8 h-8 rounded-lg bg-orange-100 border border-orange-300 flex items-center justify-center">
              <i class="fa-solid fa-circle-nodes text-base text-orange-600"></i>
            </div>
            <span class="text-3xs text-gray-600 mt-1 text-center leading-tight w-14">ステップ1<br>(説明)</span>
          </div>
          <i class="fa-solid fa-arrow-right text-gray-400 text-sm"></i>
          <div class="flex flex-col items-center">
            <div class="w-8 h-8 rounded-lg bg-orange-100 border border-orange-300 flex items-center justify-center">
              <i class="fa-solid fa-wave-square text-base text-orange-600"></i>
            </div>
            <span class="text-3xs text-gray-600 mt-1 text-center leading-tight w-14">ステップ2<br>(説明)</span>
          </div>
          <i class="fa-solid fa-arrow-right text-gray-400 text-sm"></i>
          <div class="flex flex-col items-center">
            <div class="w-8 h-8 rounded-lg bg-orange-100 border border-orange-300 flex items-center justify-center">
              <i class="fa-solid fa-chart-line text-base text-orange-600"></i>
            </div>
            <span class="text-3xs text-gray-600 mt-1 text-center leading-tight w-14">ステップ3<br>(説明)</span>
          </div>
        </div>
      </div>
      <div class="flex-1 flex flex-col justify-center">
        <div class="text-base font-bold text-gray-800">アプローチA</div>
        <p class="text-xs text-gray-600 leading-relaxed">アプローチAの詳細な説明文がここに入ります。特徴や利点を記載してください。</p>
      </div>
    </div>
    <div class="flex items-stretch gap-4 bg-gray-50 rounded-lg p-3">
      <div class="flex flex-col items-center">
        <div class="bg-blue-600 text-white text-3xs px-2 py-1 rounded mb-2">
          アプローチBの特徴
        </div>
        <div class="flex items-center gap-1">
          <div class="flex flex-col items-center">
            <div class="w-8 h-8 rounded-lg bg-blue-100 border border-blue-300 flex items-center justify-center">
              <i class="fa-solid fa-layer-group text-base text-blue-600"></i>
            </div>
            <span class="text-3xs text-gray-600 mt-1 text-center leading-tight w-14">ステップ1<br>(説明)</span>
          </div>
          <i class="fa-solid fa-arrow-right text-gray-400 text-sm"></i>
          <div class="flex flex-col items-center">
            <div class="w-8 h-8 rounded-lg bg-blue-100 border border-blue-300 flex items-center justify-center">
              <i class="fa-solid fa-network-wired text-base text-blue-600"></i>
            </div>
            <span class="text-3xs text-gray-600 mt-1 text-center leading-tight w-14">ステップ2<br>(説明)</span>
          </div>
          <i class="fa-solid fa-arrow-right text-gray-400 text-sm"></i>
          <div class="flex flex-col items-center">
            <div class="w-8 h-8 rounded-lg bg-blue-100 border border-blue-300 flex items-center justify-center">
              <i class="fa-solid fa-forward text-base text-blue-600"></i>
            </div>
            <span class="text-3xs text-gray-600 mt-1 text-center leading-tight w-14">ステップ3<br>(説明)</span>
          </div>
        </div>
      </div>
      <div class="flex-1 flex flex-col justify-center">
        <div class="text-base font-bold text-gray-800">アプローチB</div>
        <p class="text-xs text-gray-600 leading-relaxed">アプローチBの詳細な説明文がここに入ります。特徴や利点を記載してください。</p>
      </div>
    </div>
  </div>
</div>

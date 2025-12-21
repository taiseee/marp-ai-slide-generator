---
marp: true
theme: deskrex
size: 16:9
paginate: true
footer: "@deskrex.ai"
---

<!--
  3カード（アイコン + テキスト）
  3つのポイントをアイコン付きで視覚的に表現

  JSON構造の例:
  {
    "type": "three-icon-text-cards",
    "data": {
      "title": "3つのステップ",
      "description": "説明文",
      "cards": [
        {
          "icon": "search",
          "iconColor": "blue",
          "title": "ステップ1",
          "description": "説明文"
        },
        {
          "icon": "file-lines",
          "iconColor": "green",
          "title": "ステップ2",
          "description": "説明文"
        },
        {
          "icon": "bullseye",
          "iconColor": "orange",
          "title": "ステップ3",
          "description": "説明文"
        }
      ]
    }
  }
-->

<div class="flex flex-col gap-4">
  <div>
    <h2 class="text-2xl font-bold text-gray-800">3つのステップでまとめる</h2>
    <p class="text-sm text-gray-600">アイコンで視覚的にポイントを伝えるスライド</p>
  </div>
  <div class="grid grid-cols-3 gap-6">
    <!-- カード1 -->
    <div class="flex flex-col items-center py-2">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">ステップ1</div>
      <div class="w-20 h-20 rounded-full bg-blue-100 border-2 border-blue-300 flex items-center justify-center mb-3">
        <i class="fa-solid fa-search text-3xl text-blue-600"></i>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">ここに説明文を記載します。アイコンの意味や行動を補足してください。</p>
    </div>
    <!-- カード2 -->
    <div class="flex flex-col items-center py-2">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">ステップ2</div>
      <div class="w-20 h-20 rounded-full bg-green-100 border-2 border-green-300 flex items-center justify-center mb-3">
        <i class="fa-solid fa-file-lines text-3xl text-green-600"></i>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">差し替える内容やポイントの説明を1〜2文で記載してください。</p>
    </div>
    <!-- カード3 -->
    <div class="flex flex-col items-center py-2">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">ステップ3</div>
      <div class="w-20 h-20 rounded-full bg-orange-100 border-2 border-orange-300 flex items-center justify-center mb-3">
        <i class="fa-solid fa-bullseye text-3xl text-orange-600"></i>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">要点や示したいメッセージを短く記載します。</p>
    </div>
  </div>
</div>

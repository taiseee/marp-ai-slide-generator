---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "Placeholder Header"
footer: "@deskrex.ai"
---

<!--
  dual-perspective-challenges: 2つの視点から課題を対比表示するコンポーネント

  JSON構造の例:
  {
    "type": "dual-perspective-challenges",
    "data": {
      "title": "スライドタイトル",
      "leftPersona": {
        "icon": "fa-solid fa-building",
        "label": "ペルソナA",
        "color": "blue"
      },
      "rightPersona": {
        "icon": "fa-solid fa-laptop-code",
        "label": "ペルソナB",
        "color": "blue"
      },
      "centerLabel": "カテゴリ",
      "categoryColor": "blue",
      "challenges": [
        {
          "category": "カテゴリ1",
          "left": "ペルソナAの課題1",
          "right": "ペルソナBの課題1"
        },
        {
          "category": "カテゴリ2",
          "left": "ペルソナAの課題2",
          "right": "ペルソナBの課題2"
        },
        {
          "category": "カテゴリ3",
          "left": "ペルソナAの課題3",
          "right": "ペルソナBの課題3"
        }
      ]
    }
  }
-->

<div class="h-full flex flex-col">
  <!-- Title -->
  <h2 class="text-xl font-bold text-gray-800">二つの視点から見る課題</h2>
  <!-- Main Content -->
  <div class="flex-1 flex items-center justify-center">
    <div class="grid grid-cols-3 gap-4 w-full max-w-5xl">
      <!-- Left Persona -->
      <div class="flex flex-col items-center">
        <!-- Icon -->
        <div class="mb-2">
          <i class="fa-solid fa-building fa-2x text-gray-600"></i>
        </div>
        <!-- Persona Label -->
        <div class="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-2">
          ペルソナA
        </div>
        <!-- Challenge Cards -->
        <div class="w-full space-y-2">
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">ペルソナAが抱える課題1</p>
          </div>
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">ペルソナAが抱える課題2<br>（複数行も可能）</p>
          </div>
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">ペルソナAが抱える課題3</p>
          </div>
        </div>
      </div>
      <!-- Center Categories -->
      <div class="flex flex-col items-center justify-center">
        <div class="bg-white border-2 border-gray-300 rounded-lg px-4 py-1 my-4">
          <span class="text-sm font-bold text-gray-700">課題カテゴリ</span>
        </div>
        <div class="flex flex-col justify-between h-full py-10">
          <div class="text-center">
            <span class="text-base font-bold text-blue-600">カテゴリ1</span>
          </div>
          <div class="text-center">
            <span class="text-base font-bold text-blue-600">カテゴリ2</span>
          </div>
          <div class="text-center">
            <span class="text-base font-bold text-blue-600">カテゴリ3</span>
          </div>
        </div>
      </div>
      <!-- Right Persona -->
      <div class="flex flex-col items-center">
        <!-- Icon -->
        <div class="mb-2">
          <i class="fa-solid fa-laptop-code fa-2x text-gray-600"></i>
        </div>
        <!-- Persona Label -->
        <div class="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-2">
          ペルソナB
        </div>
        <!-- Challenge Cards -->
        <div class="w-full space-y-2">
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">ペルソナBが抱える課題1</p>
          </div>
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">ペルソナBが抱える課題2<br>（複数行も可能）</p>
          </div>
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">ペルソナBが抱える課題3</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

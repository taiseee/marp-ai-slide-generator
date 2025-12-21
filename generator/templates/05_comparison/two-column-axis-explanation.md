---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  2カラム軸説明スライド（アイコン付き）

  2つの概念を左右で比較・対比して説明するスライド。
  セクションタイトル → 説明 → アイコン → サブ説明 の順で表示。

  JSON構造の例:
  {
    "type": "two-column-axis-explanation",
    "data": {
      "title": "軸タイトル：概念名 ― 説明文",
      "description": "軸の説明文がここに入ります。",
      "left": {
        "title": "左側の状態タイトル",
        "description": "左側の状態の説明文がここに入ります。特徴や条件を記載します。",
        "icon": "fa-solid fa-diagram-project",
        "iconClass": "text-slate-800",
        "subdescription": "具体例1、具体例2"
      },
      "right": {
        "title": "右側の状態タイトル",
        "description": "右側の状態の説明文がここに入ります。特徴や条件を記載します。",
        "icon": "fa-solid fa-brain",
        "iconClass": "text-amber-700",
        "subdescription": "具体例1、具体例2"
      }
    }
  }

  画像を使う場合:
  {
    "type": "two-column-axis-explanation",
    "data": {
      "title": "タイトル",
      "description": "説明文",
      "left": {
        "title": "左タイトル",
        "description": "左の説明",
        "image": "/path/to/image1.png",
        "subdescription": "補足説明1"
      },
      "right": {
        "title": "右タイトル",
        "description": "右の説明",
        "image": "/path/to/image2.png",
        "subdescription": "補足説明2"
      }
    }
  }
-->

<!-- パターン1: Font Awesomeアイコン使用 -->
<div class="h-full">
  <h2 class="text-2xl font-bold text-gray-800">軸タイトル：概念名 ― 説明文</h2>
  <p class="text-sm text-gray-600">軸の説明文がここに入ります。</p>
  <div class="grid grid-cols-2 gap-8">
    <!-- 左カラム -->
    <div class="flex flex-col">
      <h3 class="text-lg font-bold text-gray-800 mb-2 text-center">左側の状態タイトル</h3>
      <p class="text-xs text-gray-700 mb-4 leading-relaxed">左側の状態の説明文がここに入ります。特徴や条件を記載します。</p>
      <div class="flex-1 flex items-center justify-center mb-4">
        <i class="fa-solid fa-diagram-project text-6xl text-slate-800"></i>
      </div>
      <p class="text-xs text-gray-600 text-center">具体例1、具体例2</p>
    </div>
    <!-- 右カラム -->
    <div class="flex flex-col">
      <h3 class="text-lg font-bold text-gray-800 mb-2 text-center">右側の状態タイトル</h3>
      <p class="text-xs text-gray-700 mb-4 leading-relaxed">右側の状態の説明文がここに入ります。特徴や条件を記載します。</p>
      <div class="flex-1 flex items-center justify-center mb-4">
        <i class="fa-solid fa-brain text-6xl text-amber-700"></i>
      </div>
      <p class="text-xs text-gray-600 text-center">具体例1、具体例2</p>
    </div>
  </div>
</div>

---
marp: true
theme: deskrex
size: 16:9
paginate: true
footer: "@deskrex.ai"
---

<!--
  レベル×職能マトリックス
  左列にレベル、上部に職能（アイコン付き）を配置した3×3マトリックス

  JSON構造の例:
  {
    "type": "level-function-matrix",
    "data": {
      "title": "タイトル",
      "description": "説明文",
      "functions": [
        { "icon": "briefcase", "iconColor": "blue", "title": "営業マーケ" },
        { "icon": "flask", "iconColor": "green", "title": "R&D・現場" },
        { "icon": "building", "iconColor": "gray", "title": "バックオフィス" }
      ],
      "levels": [
        {
          "label": "売上創出レベル",
          "color": "blue",
          "cells": ["セル1", "セル2", "セル3"]
        },
        {
          "label": "ワークフロー自動化",
          "color": "gray",
          "cells": ["セル4", "セル5", "セル6"]
        },
        {
          "label": "タスク自動化",
          "color": "gray",
          "cells": ["セル7", "セル8", "セル9"]
        }
      ]
    }
  }
-->

<div class="flex flex-col gap-3">
  <div>
    <h2 class="text-2xl font-bold text-gray-800">レベル×機能マトリックス</h2>
    <p class="text-sm text-gray-600">機能ごとに「レベル1」→「レベル2」→「レベル3」へ段階的に活用</p>
  </div>
  <!-- ヘッダー行：空セル + 3機能 -->
  <div class="grid grid-cols-4 gap-2">
    <div></div>
    <div class="flex items-center justify-center gap-2">
      <div class="w-8 h-8 rounded-full bg-blue-100 border-2 border-blue-300 flex items-center justify-center">
        <i class="fa-solid fa-briefcase text-sm text-blue-600"></i>
      </div>
      <span class="text-xs font-bold text-gray-800">機能1</span>
    </div>
    <div class="flex items-center justify-center gap-2">
      <div class="w-8 h-8 rounded-full bg-green-100 border-2 border-green-300 flex items-center justify-center">
        <i class="fa-solid fa-flask text-sm text-green-600"></i>
      </div>
      <span class="text-xs font-bold text-gray-800">機能2</span>
    </div>
    <div class="flex items-center justify-center gap-2">
      <div class="w-8 h-8 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center">
        <i class="fa-solid fa-building text-sm text-gray-600"></i>
      </div>
      <span class="text-xs font-bold text-gray-800">機能3</span>
    </div>
  </div>
  <!-- 行1: レベル3 -->
  <div class="grid grid-cols-4 gap-2">
    <div class="bg-blue-100 border-l-4 border-blue-500 p-2 rounded-r flex items-center">
      <span class="text-xs font-bold text-blue-700">レベル3</span>
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能1×レベル3の項目A<br>• 機能1×レベル3の項目B
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能2×レベル3の項目A<br>• 機能2×レベル3の項目B
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能3×レベル3の項目A<br>• 機能3×レベル3の項目B
    </div>
  </div>
  <!-- 行2: レベル2 -->
  <div class="grid grid-cols-4 gap-2">
    <div class="bg-gray-100 border-l-4 border-gray-400 p-2 rounded-r flex items-center">
      <span class="text-xs font-bold text-gray-700">レベル2</span>
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能1×レベル2の項目A<br>• 機能1×レベル2の項目B
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能2×レベル2の項目A<br>• 機能2×レベル2の項目B
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能3×レベル2の項目A<br>• 機能3×レベル2の項目B
    </div>
  </div>
  <!-- 行3: レベル1 -->
  <div class="grid grid-cols-4 gap-2">
    <div class="bg-gray-50 border-l-4 border-gray-300 p-2 rounded-r flex items-center">
      <span class="text-xs font-bold text-gray-600">レベル1</span>
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能1×レベル1の項目A<br>• 機能1×レベル1の項目B
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能2×レベル1の項目A<br>• 機能2×レベル1の項目B
    </div>
    <div class="bg-white border border-gray-200 p-2 rounded text-2xs text-gray-700">
      • 機能3×レベル1の項目A<br>• 機能3×レベル1の項目B
    </div>
  </div>
</div>

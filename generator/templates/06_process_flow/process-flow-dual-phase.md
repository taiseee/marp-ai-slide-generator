---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  2フェーズプロセスフロースライド
  左右に分かれた2フェーズ表示（画像+ステップリスト）

  JSON構造の例:
  {
    "type": "process-flow-dual-phase",
    "data": {
      "title": "業務フロー",
      "phase1": {
        "label": "Phase 1",
        "title": "自動処理",
        "color": "blue",
        "image": "path/to/image1.jpg",
        "steps": [
          "ステップ1-1",
          "ステップ1-2",
          "ステップ1-3"
        ]
      },
      "phase2": {
        "label": "Phase 2",
        "title": "フェーズ2タイトル",
        "color": "green",
        "image": "path/to/image2.jpg",
        "steps": [
          "ステップ2-1",
          "ステップ2-2",
          "ステップ2-3"
        ]
      }
    }
  }
-->

<div class="h-full px-6 pb-4 flex flex-col">
  <h2 class="text-xl font-bold text-gray-800 text-center mb-2">業務フロー</h2>
  <div class="flex gap-4 flex-1">
    <!-- フェーズ1 -->
    <div class="w-1/2 flex flex-col">
      <div class="flex items-center gap-2 mb-2">
        <div class="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold">Phase 1</div>
        <span class="text-base font-bold text-gray-800">フェーズ1タイトル</span>
      </div>
      <div class="flex-1 bg-blue-50 rounded-xl p-3 flex flex-col">
        <div class="flex-1 bg-gray-300 rounded-lg mb-2 flex items-center justify-center">
          <span class="text-gray-500">画像1</span>
        </div>
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <div class="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xs">1</div>
            <span class="text-xs text-gray-700">ステップ1-1</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xs">2</div>
            <span class="text-xs text-gray-700">ステップ1-2</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xs">3</div>
            <span class="text-xs text-gray-700">ステップ1-3</span>
          </div>
        </div>
      </div>
    </div>
    <!-- フェーズ2 -->
    <div class="w-1/2 flex flex-col">
      <div class="flex items-center gap-2 mb-2">
        <div class="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">Phase 2</div>
        <span class="text-base font-bold text-gray-800">フェーズ2タイトル</span>
      </div>
      <div class="flex-1 bg-green-50 rounded-xl p-3 flex flex-col">
        <div class="flex-1 bg-gray-300 rounded-lg mb-2 flex items-center justify-center">
          <span class="text-gray-500">画像2</span>
        </div>
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <div class="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-2xs">1</div>
            <span class="text-xs text-gray-700">ステップ2-1</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-2xs">2</div>
            <span class="text-xs text-gray-700">ステップ2-2</span>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-2xs">3</div>
            <span class="text-xs text-gray-700">ステップ2-3</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
# 白黒を起点にシンプルにしつつ、青色は改善点や論点への注目の際に、緑色は成功やプラスの転換の際に使う。
style: |
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---

<!-- 4×4コンポーネントマトリクススライド -->

<div>
  <div class="mb-3">
    <h2 class="text-2xl font-bold text-gray-800">マトリクスタイトル</h2>
    <p class="text-sm text-gray-600 mt-2">マトリクスの概要説明がここに入ります。</p>
  </div>
  <div class="grid grid-cols-4 gap-1">
    <!-- Row 1 -->
    <div class="bg-gray-50 border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ1</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-gray-50 border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ2</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-gray-50 border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ3</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-gray-50 border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ4</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <!-- Row 2 -->
    <div class="bg-white border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ5</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-white border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ6</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-white border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ7</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-white border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ8</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <!-- Row 3 -->
    <div class="bg-gray-50 border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ9</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-gray-50 border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ10</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-gray-50 border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ11</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-gray-50 border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ12</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <!-- Row 4 -->
    <div class="bg-white border border-gray-300 p-3 rounded">
      <div class="flex items-center gap-1 font-semibold text-gray-800 mb-1 text-2xs"><i class="fa-solid fa-layer-group text-blue-600"></i><span>カテゴリ13</span></div>
      <div class="text-gray-600 text-3xs">例：具体的な事例・説明</div>
    </div>
    <div class="bg-white border border-gray-300 p-3 rounded text-center">
      <div class="text-gray-400 text-3xs">...</div>
    </div>
    <div class="bg-white border border-gray-300 p-3 rounded text-center">
      <div class="text-gray-400 text-3xs">...</div>
    </div>
    <div class="bg-white border border-gray-300 p-3 rounded text-center">
      <div class="text-gray-400 text-3xs">...</div>
    </div>
  </div>
</div>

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

<!-- 3段階プロセス × 2カテゴリマトリックススライド -->

<div>
  <h1 class="text-2xl font-bold text-gray-800">スライドタイトル</h1>
  <!-- プロセスフロー -->
  <div class="flex items-center justify-end gap-0 mb-4">
    <div class="bg-blue-400 text-white px-10 py-2 text-sm font-bold flex items-center justify-center" style="clip-path: polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%);">
      プロセス1
    </div>
    <div class="bg-green-500 text-white px-10 py-2 text-sm font-bold flex items-center justify-center" style="clip-path: polygon(10% 0, 90% 0, 100% 50%, 90% 100%, 10% 100%, 0 50%);">
      プロセス2
    </div>
    <div class="bg-yellow-500 text-white px-10 py-2 text-sm font-bold flex items-center justify-center" style="clip-path: polygon(10% 0, 100% 0, 100% 100%, 0 100%, 10% 50%);">
      プロセス3
    </div>
  </div>
  <!-- グリッド: ラベル列 + 3列のコンテンツ -->
  <div class="grid grid-cols-4 gap-1">
    <!-- ラベル列: 2行均等（カテゴリ1.5行ずつ） -->
    <div class="grid grid-rows-2 gap-1">
      <div class="bg-gray-100 p-2 rounded flex flex-col justify-center">
        <p class="text-xs font-bold text-gray-800 mb-0.5">カテゴリ1</p>
        <p class="text-xs text-gray-600">カテゴリ1の説明</p>
      </div>
      <div class="bg-gray-100 p-2 rounded flex flex-col justify-center">
        <p class="text-xs font-bold text-gray-800 mb-0.5">カテゴリ2</p>
        <p class="text-2xs text-gray-600">カテゴリ2の説明</p>
      </div>
    </div>
    <!-- コンテンツ列: プロセス1（3行均等） -->
    <div class="grid grid-rows-3 gap-1">
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ1 × プロセス1の内容</p>
      </div>
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ1~2 × プロセス1の内容（2行目）</p>
      </div>
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ2 × プロセス1の内容</p>
      </div>
    </div>
    <!-- コンテンツ列: プロセス2（3行均等） -->
    <div class="grid grid-rows-3 gap-1">
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ1 × プロセス2の内容</p>
      </div>
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ1~2 × プロセス2の内容（2行目）</p>
      </div>
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ2 × プロセス2の内容</p>
      </div>
    </div>
    <!-- コンテンツ列: プロセス3（3行均等） -->
    <div class="grid grid-rows-3 gap-1">
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ1 × プロセス3の内容</p>
      </div>
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ1~2 × プロセス3の内容（2行目）</p>
      </div>
      <div class="flex items-center gap-0.5">
        <span class="text-sm text-gray-600">→</span>
        <p class="text-xs text-gray-800 leading-tight">カテゴリ2 × プロセス3の内容</p>
      </div>
    </div>
  </div>
  <!-- 下部のメッセージ -->
  <div class="mt-4 text-center">
    <p class="text-lg font-bold text-gray-800">下部メッセージ</p>
  </div>
</div>



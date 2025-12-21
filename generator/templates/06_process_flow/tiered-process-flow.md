---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
style: |
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---
<!-- tiered-process-flow: 階層型プロセスフロー -->
<h2 class="text-2xl font-bold text-gray-800">ここにタイトルが入ります。</h2>
<!-- メインコンテンツ -->
<div class="flex gap-3">
  <!-- 左：メインプロセスボックス -->
    <div class="bg-white rounded-xl border-4 border-blue-300 p-3 w-5/10">
      <!-- ヘッダー部分 -->
      <div class="flex items-center gap-2 mb-2">
        <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <i class="fa-solid fa-book-open text-blue-600 text-lg"></i>
        </div>
        <h3 class="text-lg font-bold text-blue-800">メインプロセス名</h3>
      </div>
      <!-- ステップ形式（横並び） -->
      <div class="flex items-center gap-2">
        <!-- Step 1 -->
        <div class="flex flex-col items-center text-center">
          <div class="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mb-1">
            <span class="text-white text-2xs font-bold">1</span>
          </div>
          <span class="text-2xs font-bold text-blue-700">ステップ1タイトル</span>
          <span class="text-3xs text-gray-600">ステップ1の説明</span>
        </div>
        <i class="fa-solid fa-chevron-right text-blue-400 text-xs"></i>
        <!-- Step 2 -->
        <div class="flex flex-col items-center text-center">
          <div class="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mb-1">
            <span class="text-white text-2xs font-bold">2</span>
          </div>
          <span class="text-2xs font-bold text-blue-700">ステップ2タイトル</span>
          <span class="text-3xs text-gray-600">ステップ2の説明</span>
        </div>
        <i class="fa-solid fa-chevron-right text-blue-400 text-xs"></i>
        <!-- Step 3 -->
        <div class="flex flex-col items-center text-center">
          <div class="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mb-1">
            <span class="text-white text-2xs font-bold">3</span>
          </div>
          <span class="text-2xs font-bold text-blue-700">ステップ3タイトル</span>
          <span class="text-3xs text-gray-600">ステップ3の説明</span>
        </div>
      </div>
    </div>
  <!-- 右：派生プロセス（横並び） -->
  <div class="flex flex-col w-5/10">
    <div class="flex items-center gap-2">
      <i class="fa-solid fa-arrow-right text-blue-500 text-lg"></i>
      <!-- 派生プロセス1 -->
      <div class="bg-blue-600 rounded-lg border-2 border-white p-1.5">
        <div class="flex items-center gap-1">
          <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <i class="fa-solid fa-magnifying-glass text-blue-600 text-2xs"></i>
          </div>
          <div>
            <h3 class="text-2xs font-bold text-white">派生プロセス1</h3>
          </div>
        </div>
      </div>
      <i class="fa-solid fa-arrow-right text-blue-500 text-sm"></i>
      <!-- 派生プロセス2 -->
      <div class="bg-blue-600 rounded-lg border-2 border-white p-1.5">
        <div class="flex items-center gap-1">
          <div class="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <i class="fa-solid fa-rocket text-blue-600 text-2xs"></i>
          </div>
          <div>
            <h3 class="text-2xs font-bold text-white">派生プロセス2</h3>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-center items-center h-full gap-2">
      <i class="fa-solid fa-arrow-up text-blue-500 text-2xl"></i>
      <i class="fa-solid fa-arrow-down text-blue-500 text-2xl"></i>
    </div>
  </div>
</div>
<!-- 下段：セカンダリプロセス（横長） -->
<div class="flex mt-2">
  <div class="w-3/10 flex items-center justify-center">
    <div class="flex flex-col">
      <i class="fa-solid fa-arrow-down text-blue-500 text-2xl"></i>
      <i class="fa-solid fa-arrow-right text-blue-500 text-2xl ml-4"></i>
    </div>
  </div>
  <div class="w-7/10 bg-blue-900 rounded-xl border-2 border-blue-300 p-3 flex items-center gap-4">
    <!-- アイコン＋タイトル -->
    <div class="flex items-center gap-2">
      <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
        <i class="fa-solid fa-robot text-blue-800 text-lg"></i>
      </div>
      <h3 class="text-lg font-bold text-white">セカンダリプロセス名</h3>
    </div>
    <!-- ステップ形式（横並び） -->
    <div class="flex items-center gap-2">
      <!-- Step 1 -->
      <div class="flex flex-col items-center text-center">
        <div class="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mb-1">
          <span class="text-blue-900 text-2xs font-bold">1</span>
        </div>
        <span class="text-2xs font-bold text-white">ステップ1タイトル</span>
        <span class="text-3xs text-blue-200">ステップ1の説明</span>
      </div>
      <i class="fa-solid fa-chevron-right text-blue-300 text-xs"></i>
      <!-- Step 2 -->
      <div class="flex flex-col items-center text-center">
        <div class="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mb-1">
          <span class="text-blue-900 text-2xs font-bold">2</span>
        </div>
        <span class="text-2xs font-bold text-white">ステップ2タイトル</span>
        <span class="text-3xs text-blue-200">ステップ2の説明</span>
      </div>
      <i class="fa-solid fa-chevron-right text-blue-300 text-xs"></i>
      <!-- Step 3 -->
      <div class="flex flex-col items-center text-center">
        <div class="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mb-1">
          <span class="text-blue-900 text-2xs font-bold">3</span>
        </div>
        <span class="text-2xs font-bold text-white">ステップ3タイトル</span>
        <span class="text-3xs text-blue-200">ステップ3の説明</span>
      </div>
    </div>
  </div>
</div>
<!-- まとめ -->
<p class="text-base font-bold text-blue-700 text-center mt-3">ここにまとめのテキストが入ります。</p>

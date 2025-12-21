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

<!-- 戦略比較・円形番号スライド -->

<div class="mb-3">
  <h2 class="text-xl font-bold text-gray-800">戦略選択のタイトル</h2>
  <p class="text-2xs text-gray-600">戦略選択の概要説明がここに入ります。</p>
</div>
<div class="grid grid-cols-2 gap-4">
  <div class="bg-white p-4 rounded-lg border border-gray-200">
    <div class="flex items-center gap-3 mb-3">
      <div class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
        <span class="text-white text-base font-bold">A</span>
      </div>
      <h3 class="text-sm font-bold text-gray-800">戦略Aの名称</h3>
    </div>
    <ul class="text-2xs text-gray-700 space-y-1">
      <li>戦略Aの特徴1</li>
      <li>戦略Aの特徴2</li>
      <li>戦略Aの特徴3</li>
    </ul>
  </div>
  <div class="bg-white p-4 rounded-lg border-2 border-gray-800">
    <div class="flex items-center gap-3 mb-3">
      <div class="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
        <span class="text-white text-base font-bold">B</span>
      </div>
      <div>
        <h3 class="text-sm font-bold text-gray-800">戦略Bの名称</h3>
        <span class="text-3xs bg-gray-800 text-white px-1 rounded">推奨</span>
      </div>
    </div>
    <ul class="text-2xs text-gray-700 space-y-1">
      <li>戦略Bの特徴1</li>
      <li>戦略Bの特徴2</li>
      <li>戦略Bの特徴3</li>
    </ul>
  </div>
</div>

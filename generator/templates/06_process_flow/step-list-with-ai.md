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
<!-- Step List (with AI column, 5 steps) -->
<!-- プレースホルダ [[...]] を実データに置き換えて利用してください -->
<div>
  <div>
    <h2 class="text-2xl font-bold text-gray-800">[[SECTION_TITLE]]</h2>
  </div>
  <div class="flex flex-col gap-3">
    <div class="flex items-center gap-3 bg-gray-50 rounded-lg ">
      <div class="flex justify-center items-center w-16 shrink-0"></div>
      <div class="w-48 shrink-0 text-xs font-semibold text-gray-600">名前</div>
      <div class="w-20 shrink-0 text-2xs font-semibold text-gray-500">列名A</div>
      <div class="flex-1 text-2xs font-semibold text-gray-600">列名B</div>
      <div class="flex-1 text-2xs font-semibold text-green-700">列名C</div>
    </div>
    <div class="flex items-start gap-3 bg-white rounded-lg ">
      <div class="flex justify-center items-center w-16 shrink-0"><div class="bg-blue-600 text-white text-center rounded-full px-3 py-2 text-2xs font-bold">[[STEP1]]</div></div>
      <div class="w-48 shrink-0 text-sm font-semibold text-gray-800">[[STEP1_NAME]]</div>
      <div class="w-20 shrink-0 text-xs text-gray-500">[[STEP1_COLA]]</div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">[[STEP1_COLB]]</div>
      <div class="flex-1 text-2xs text-green-600 leading-snug">[[STEP1_COLC]]</div>
    </div>
    <div class="flex items-start gap-3 bg-white rounded-lg ">
      <div class="flex justify-center items-center w-16 shrink-0"><div class="bg-blue-600 text-white text-center rounded-full px-3 py-2 text-2xs font-bold">[[STEP2]]</div></div>
      <div class="w-48 shrink-0 text-sm font-semibold text-gray-800">[[STEP2_NAME]]</div>
      <div class="w-20 shrink-0 text-xs text-gray-500">[[STEP2_COLA]]</div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">[[STEP2_COLB]]</div>
      <div class="flex-1 text-2xs text-green-600 leading-snug">[[STEP2_COLC]]</div>
    </div>
    <div class="flex items-start gap-3 bg-white rounded-lg ">
      <div class="flex justify-center items-center w-16 shrink-0"><div class="bg-blue-600 text-white text-center rounded-full px-3 py-2 text-2xs font-bold">[[STEP3]]</div></div>
      <div class="w-48 shrink-0 text-sm font-semibold text-gray-800">[[STEP3_NAME]]</div>
      <div class="w-20 shrink-0 text-xs text-gray-500">[[STEP3_COLA]]</div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">[[STEP3_COLB]]</div>
      <div class="flex-1 text-2xs text-green-600 leading-snug">[[STEP3_COLC]]</div>
    </div>
    <div class="flex items-start gap-3 bg-white rounded-lg ">
      <div class="flex justify-center items-center w-16 shrink-0"><div class="bg-blue-600 text-white text-center rounded-full px-3 py-2 text-2xs font-bold">[[STEP4]]</div></div>
      <div class="w-48 shrink-0 text-sm font-semibold text-gray-800">[[STEP4_NAME]]</div>
      <div class="w-20 shrink-0 text-xs text-gray-500">[[STEP4_COLA]]</div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">[[STEP4_COLB]]</div>
      <div class="flex-1 text-2xs text-green-600 leading-snug">[[STEP4_COLC]]</div>
    </div>
    <div class="flex items-start gap-3 bg-white rounded-lg ">
      <div class="flex justify-center items-center w-16 shrink-0"><div class="bg-blue-600 text-white text-center rounded-full px-3 py-2 text-2xs font-bold">[[STEP5]]</div></div>
      <div class="w-48 shrink-0 text-sm font-semibold text-gray-800">[[STEP5_NAME]]</div>
      <div class="w-20 shrink-0 text-xs text-gray-500">[[STEP5_COLA]]</div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">[[STEP5_COLB]]</div>
      <div class="flex-1 text-2xs text-green-600 leading-snug">[[STEP5_COLC]]</div>
    </div>
  </div>
</div>

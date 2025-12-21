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

<!-- 4列グリッド分析フレームワークスライド -->

<div class="mb-4">
  <h2 class="text-xl font-semibold text-gray-900 tracking-tight">{title}</h2>
  <p class="text-2xs text-gray-500 mt-1 font-light">{description}</p>
</div>
<div class="grid grid-cols-4 gap-3">
  <!-- Column 1 -->
  <div class="bg-gray-50 rounded-2xl p-4">
    <div class="flex items-center gap-2 mb-3">
      <i class="fa-solid fa-cubes fa-lg text-gray-700"></i>
      <span class="text-2xs font-semibold text-gray-900">{column1.header}</span>
    </div>
    <div class="text-3xs text-gray-700">
      <div class="font-medium">{column1.category1}</div>
      <div class="text-3xs text-gray-500 pl-2">{item1}</div>
      <div class="text-3xs text-gray-500 pl-2">{item2}</div>
      <div class="text-3xs text-gray-500 pl-2">{item3}</div>
      <div class="font-medium mt-2">{column1.category2}</div>
      <div class="text-3xs text-gray-500 pl-2">{item4}</div>
    </div>
  </div>
  <!-- Column 2 -->
  <div class="bg-gray-50 rounded-2xl p-4">
    <div class="flex items-center gap-2 mb-3">
      <i class="fa-solid fa-bullseye fa-lg text-gray-700"></i>
      <span class="text-2xs font-semibold text-gray-900">{column2.header}</span>
    </div>
    <div class="text-3xs text-gray-700">
      <div>{column2.item1}</div>
      <div>{column2.item2}</div>
    </div>
  </div>
  <!-- Column 3 -->
  <div class="bg-gray-50 rounded-2xl p-4">
    <div class="flex items-center gap-2 mb-3">
      <i class="fa-solid fa-microscope fa-lg text-gray-700"></i>
      <span class="text-2xs font-semibold text-gray-900">{column3.header}</span>
    </div>
    <div class="text-3xs text-gray-700">
      {column3.name}<br>
      <span class="text-gray-500">({column3.abbreviation})</span><br>
      {column3.method}
    </div>
  </div>
  <!-- Column 4 -->
  <div class="bg-gray-50 rounded-2xl p-4">
    <div class="flex items-center gap-2 mb-3">
      <i class="fa-solid fa-chart-simple fa-lg text-gray-700"></i>
      <span class="text-2xs font-semibold text-gray-900">{column4.header}</span>
    </div>
    <div class="text-3xs text-gray-700">
      <div class="bg-white rounded-xl p-2 mb-2">
        <div class="font-medium text-gray-900 mb-1">{column4.metric1.label}</div>
        <div class="text-gray-500">
          <div>{itemA}: <span class="font-medium text-gray-900">{value1}</span></div>
          <div>{itemB}: <span class="font-medium text-gray-900">{value2}</span></div>
          <div>{itemC}: <span class="font-medium text-gray-900">{value3}</span></div>
        </div>
      </div>
      <div class="bg-white rounded-xl p-2">
        <div class="font-medium text-gray-900 mb-1">{column4.metric2.label}</div>
        <div class="text-gray-500">{column4.metric2.detail}</div>
      </div>
    </div>
  </div>
</div>
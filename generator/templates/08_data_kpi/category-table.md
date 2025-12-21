---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
# 白黒を起点にシンプルにしつつ、青色は改善点や論点への注目の際に、緑色は成功やプラスの転換の際に使う。
style: |
  @import url('https://cdn.tailwindcss.com/3.0.0');
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---

<!-- 分類テーブルスライド -->

<h1 class="text-2xl font-bold mb-4">分類テーブルのタイトル</h1>
<div class="overflow-x-auto">
  <table class="w-full border-collapse text-2xs leading-tight">
    <thead>
      <tr>
        <th class="border border-gray-300 p-2 bg-gray-800 text-white w-[12%] text-xs"></th>
        <th class="border border-gray-300 p-2 bg-gray-800 text-white text-xs" colspan="2">カテゴリA</th>
        <th class="border border-gray-300 p-2 bg-gray-800 text-white text-xs" colspan="2">カテゴリB</th>
      </tr>
      <tr>
        <th class="border border-gray-300 p-2 bg-gray-100 text-2xs"></th>
        <th class="border border-gray-300 p-2 bg-gray-50 w-[22%] text-2xs">サブカテゴリ1</th>
        <th class="border border-gray-300 p-2 bg-gray-50 w-[22%] text-2xs">サブカテゴリ2</th>
        <th class="border border-gray-300 p-2 bg-gray-50 w-[22%] text-2xs">サブカテゴリ1</th>
        <th class="border border-gray-300 p-2 bg-gray-50 w-[22%] text-2xs">サブカテゴリ2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-gray-300 p-2 font-bold bg-gray-100 text-2xs">分類項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
      </tr>
      <tr>
        <td class="border border-gray-300 p-2 font-bold bg-gray-100 text-2xs">分類項目2</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
      </tr>
      <tr>
        <td class="border border-gray-300 p-2 font-bold bg-gray-100 text-2xs">分類項目3</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
        <td class="border border-gray-300 p-2 text-2xs">内容項目1</td>
      </tr>
    </tbody>
  </table>
</div>

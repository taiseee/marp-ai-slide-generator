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

<!-- company-overview.md -->
<!-- 会社概要 -->
<div>
  <h2 class="text-2xl font-bold text-gray-800 mb-12">会社概要</h2>
  <div class="grid grid-cols-2">
    <!-- 左側：ロゴとブランディング -->
    <div class="flex flex-col space-y-8 items-center">
      <img
        src="ここにロゴのパスが入ります"
        alt="ロゴ"
        class="w-40 h-20 object-contain"
      >
      <div class="flex flex-col items-center text-center space-y-4">
        <div class="text-4xl font-bold text-gray-800">サービス名</div>
        <div class="border-b-4 border-blue-300 w-60 mx-auto"></div>
        <div class="text-xl font-semibold text-gray-800">会社名</div>
        <div class="text-sm text-gray-600">住所</div>
      </div>
    </div>
    <!-- 右側：会社情報テーブル -->
    <div class="flex flex-col gap-2">
      <div class="grid grid-cols-2 border-b border-blue-200">
        <div class="text-sm font-bold text-gray-800">社名</div>
        <div class="text-sm text-gray-800">会社名</div>
      </div>
      <div class="grid grid-cols-2 border-b border-blue-200">
        <div class="text-sm font-bold text-gray-800">設立</div>
        <div class="text-sm text-gray-800">設立年月日</div>
      </div>
      <div class="grid grid-cols-2 border-b border-blue-200">
        <div class="text-sm font-bold text-gray-800">資本金</div>
        <div class="text-sm text-gray-800">資本金</div>
      </div>
      <div class="grid grid-cols-2 border-b border-blue-200">
        <div class="text-sm font-bold text-gray-800">役員</div>
        <div class="text-sm text-gray-800">役員名</div>
      </div>
      <div class="grid grid-cols-2 border-b border-blue-200">
        <div class="text-sm font-bold text-gray-800">事業内容</div>
        <div class="text-sm text-gray-800">
          事業内容1<br>
          事業内容2<br>
          事業内容3
        </div>
      </div>
      <div class="grid grid-cols-2 border-b border-blue-200">
        <div class="text-sm font-bold text-gray-800">従業員数</div>
        <div class="text-sm text-gray-800">従業員数</div>
      </div>
    </div>
  </div>
</div>
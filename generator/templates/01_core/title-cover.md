---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "ここにFooterが入ります。"
# 白黒を起点にシンプルにしつつ、青色は改善点や論点への注目の際に、緑色は成功やプラスの転換の際に使う。
style: |
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---
<!--
  タイトルスライド

  JSON構造の例:
  {
    "type": "title-cover",
    "data": {
      "subtitle": "ミニタイトル（任意）",
      "mainTitle": "メインタイトル",
      // または mainTitle_line_1 + mainTitle_line_2 で2行に分ける
      "description": "説明文（任意）",
      "company": "会社名",
      "presenter": "発表者名",
      "logo": {
        "src": "/path/to/logo.svg",
        "alt": "ロゴ",
        "width": "w-10",   // 任意、デフォルト: w-10
        "height": "h-5"    // 任意、デフォルト: h-5
      },
      "serviceName": "サービス名（任意）",
      "date": "2025年1月1日"
    }
  }
-->
<!-- _class: title -->
<!-- タイトルスライド -->
<div class="flex flex-col gap-4">
  <div class="flex flex-col gap-1">
    <div class="text-base text-gray-600">ここにミニタイトルが入ります。（任意）</div>
    <div class="text-3xl font-bold">ここにメインタイトルが入ります。</div>
    <div class="text-3xl font-bold">ここにサブタイトルが入ります。（任意）</div>
    <div class="text-2xl text-gray-700">ここに説明文が入ります。（任意）</div>
  </div>
  <div class="flex flex-col gap-1">
    <div class="text-base">ここに会社名が入ります。</div>
    <div class="text-xs">ここに発表者名が入ります。</div>
  </div>
  <div class="flex items-center gap-2">
    <img src="/Users/itarutomy/Library/CloudStorage/GoogleDrive-deskresearchai@gmail.com/マイドライブ/00_共通/99_ソフトウェア/marp/assets/deskrex/icons/rex_icon.svg" alt="Deskrex.AI" class="w-10 h-5">
    <div class="text-base">ここにサービス名が入ります。（任意）</div>
  </div>
  <div class="text-xs">ここに日付が入ります。</div>
</div>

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
<!--
  終了スライド

  JSON構造の例:
  {
    "type": "thank-you",
    "data": {
      "message": "Thank you.",
      "subtitle": "サブテキスト（任意）",
      "logo": {
        "src": "/path/to/logo.svg",
        "alt": "ロゴ",
        "width": "w-12",   // 任意、デフォルト: w-12
        "height": "h-7"    // 任意、デフォルト: h-7
      }
    }
  }
-->
<!-- _class: title -->
<!-- 終了スライド -->

<div>
  <div class="absolute bottom-12 left-8 flex items-center space-x-4">
    <img 
      src="ここにロゴのパスが入ります" 
      alt="ロゴ" 
      class="w-12 h-7"
    >
    <div class="text-2xl font-medium text-gray-700">Thank you.</div>
  </div>
</div>
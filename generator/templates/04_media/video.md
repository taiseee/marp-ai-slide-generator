---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---
<!--
  動画スライド

  JSON構造の例:
  {
    "type": "video",
    "data": {
      "src": "path/to/video.mp4",
      "controls": true,
      "autoplay": false,
      "loop": false,
      "muted": false
    }
  }

  パラメータ:
  - src: 動画ファイルのパス（必須）
  - controls: 再生コントロールを表示（省略可、true/false）
  - autoplay: 自動再生（省略可、true/false）
  - loop: ループ再生（省略可、true/false）
  - muted: ミュート（省略可、true/false）
-->
<!-- 例1: コントロール付き動画 -->
<div class="flex flex-col items-center justify-center h-full">
  <video
    src="[動画ファイルパス.mp4]"
    controls
    class="max-w-full max-h-full"
  >
    お使いのブラウザは動画タグをサポートしていません。
  </video>
</div>

---

<!-- 例2: 自動再生・ループ・ミュート（背景動画向け） -->
<div class="flex flex-col items-center justify-center h-full">
  <video
    src="[動画ファイルパス.mp4]"
    autoplay
    loop
    muted
    class="max-w-full max-h-full"
  >
    お使いのブラウザは動画タグをサポートしていません。
  </video>
</div>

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

<!-- 2事例紹介スライド（縦並びレイアウト） -->
<div class="flex flex-col justify-between">
  <!-- メインタイトルと説明 -->
  <div class="mb-4">
    <p class="text-2xl font-bold mb-1">[メインタイトル]</p>
    <p class="text-sm text-gray-600">[説明がここに入ります]</p>
  </div>

  <!-- スタートアップ事例1 -->
  <div>
    <div class="grid grid-cols-2 gap-8">
      <div class="flex items-start justify-center">
        <img src="[事例画像パス]" alt="[事例1画像]" class="w-full h-4/10 object-cover rounded-lg">
      </div>
      <div class="flex flex-col justify-start">
        <p class="text-base font-bold mb-1">[事例1タイトル・名称]</p>
        <a href="#" class="text-blue-500 hover:text-blue-700 mb-1 text-2xs">[参考リンク・URL]</a>
        <p class="text-gray-700 text-sm">
          [事例1の説明文]100文字程度で概要、特徴、アプローチなどを説明します。
        </p>
      </div>
    </div>
  </div>

  <!-- スタートアップ事例2 -->
  <div>
    <div class="grid grid-cols-2 gap-8">
      <div class="flex items-start justify-center">
        <img src="[事例画像パス]" alt="[事例2画像]" class="w-full h-4/10 object-cover rounded-lg">
      </div>
      <div class="flex flex-col justify-start">
        <p class="text-base font-bold mb-1">[事例2タイトル・名称]</p>
        <a href="#" class="text-blue-500 hover:text-blue-700 mb-1 text-2xs">[参考リンク・URL]</a>
        <p class="text-gray-700 text-sm">
          [事例2の説明文]100文字程度で概要、特徴、アプローチなどを説明します。
        </p>
      </div>
    </div>
  </div>
</div>
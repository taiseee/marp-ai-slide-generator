---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  企業比較メトリクス（2社の数値比較）
  時価総額、PSRなど複数の指標を並列表示

  JSON構造の例:
  {
    "type": "before-after-comparison-metrics-dual",
    "data": {
      "left": {
        "image": "path/to/logo1.png",
        "metric1Label": "時価総額",
        "metric1Value": "XX",
        "metric1Unit": "単位",
        "metric2Label": "指標2",
        "metric2Value": "XX",
        "metric2Unit": "倍",
        "note": "※XXXX年：補足情報"
      },
      "right": {
        "image": "path/to/logo2.png",
        "metric1Label": "指標1",
        "metric1Value": "XX",
        "metric1Unit": "単位",
        "metric2Label": "指標2",
        "metric2Value": "XX",
        "metric2Unit": "倍",
        "note": "※XXXX年：補足情報"
      }
    }
  }
-->

<div class="h-full">
  <div class="flex h-full gap-6">
    <!-- 左側 -->
    <div class="w-1/2 bg-gray-100 rounded-xl p-6 flex flex-col justify-center">
      <div class="h-32 bg-gray-300 rounded-lg mb-4 flex items-center justify-center">
        <span class="text-gray-500">企業ロゴ / 画像</span>
      </div>
      <div class="text-center">
        <p class="text-sm text-gray-600 mb-1">指標1</p>
        <p class="text-4xl font-bold text-gray-800">XX<span class="text-xl text-blue-500">単位</span></p>
        <div class="mt-3 pt-3 border-t border-gray-300">
          <p class="text-sm text-gray-600">指標2</p>
          <p class="text-2xl font-bold text-blue-500">XX<span class="text-base">倍</span></p>
        </div>
        <p class="text-xs text-gray-400 mt-2">※XXXX年：補足情報</p>
      </div>
    </div>
    <!-- 右側 -->
    <div class="w-1/2 bg-gray-100 rounded-xl p-6 flex flex-col justify-center">
      <div class="h-32 bg-gray-300 rounded-lg mb-4 flex items-center justify-center">
        <span class="text-gray-500">企業ロゴ / 画像</span>
      </div>
      <div class="text-center">
        <p class="text-sm text-gray-600 mb-1">指標1</p>
        <p class="text-4xl font-bold text-gray-800">XX<span class="text-xl text-blue-500">単位</span></p>
        <div class="mt-3 pt-3 border-t border-gray-300">
          <p class="text-sm text-gray-600">指標2</p>
          <p class="text-2xl font-bold text-blue-500">XX<span class="text-base">倍</span></p>
        </div>
        <p class="text-xs text-gray-400 mt-2">※XXXX年：補足情報</p>
      </div>
    </div>
  </div>
</div>

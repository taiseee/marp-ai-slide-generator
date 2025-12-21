---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  2軸マトリクス上のプラン配置（10×9メッシュ版）

  2つの軸を背景に、各プランをグリッド配置で表現する汎用スライド
  10×9の細かいメッシュで精密な位置指定が可能

  JSON構造の例:
  {
    "type": "axis-matrix-plans",
    "data": {
      "title": "マトリクスタイトル",
      "yAxisLabel": "Y軸ラベル",
      "yAxisTop": "Y軸上端ラベル",
      "yAxisBottom": "Y軸下端ラベル",
      "xAxisLabel": "X軸ラベル",
      "xAxisLeft": "X軸左端ラベル",
      "xAxisRight": "X軸右端ラベル",
      "plans": [
        {
          "name": "プラン名",
          "description": "説明文",
          "example": "ex:具体例（省略可）",
          "color": "orange",
          "borderShade": "300",
          "gridPosition": "col-start-1 col-span-5 row-start-7 row-span-3",
          "extra": {
            "gridPosition": "col-start-6 col-span-5 row-start-7 row-span-3",
            "align": "start",
            "logos": [{ "src": "path/to/logo.png" }],
            "price": "¥100,000〜",
            "priceMargin": "ml-2"
          }
        }
      ]
    }
  }

  gridPosition の指定方法（10×9メッシュ）:
  - col-start-1〜10: 列の開始位置（1=左端, 10=右端）
  - row-start-1〜9: 行の開始位置（1=上端, 9=下端）
  - col-span-1〜10: 列方向のスパン数
  - row-span-1〜9: 行方向のスパン数

  extra オプション:
  - gridPosition: 追加情報の配置位置
  - align: 配置方向（start=左寄せ, end=右寄せ）
  - logos: ロゴ画像の配列（{ src: "path" }）
  - price: 価格表示
  - priceMargin: マージン調整クラス（ml-2, mr-2など）
-->

<!-- パターン1: 基本的な3プラン（階段状配置） -->
<div>
  <h2 class="text-2xl font-bold text-gray-800">マトリクスタイトル</h2>
  <div class="flex flex-1 gap-2">
    <div class="flex flex-col justify-between text-2xs font-medium text-gray-500 py-4 w-16">
      <span class="text-right">Y軸上端ラベル</span>
      <div class="flex items-center gap-1">
        <span class="text-xs font-bold text-gray-700">Y軸</span>
      </div>
      <span class="text-right">Y軸下端ラベル</span>
    </div>
    <div class="flex-1 flex flex-col">
      <div class="flex-1 bg-gradient-to-br from-amber-50 via-orange-50 to-orange-100 rounded-lg p-3">
        <div class="grid grid-cols-10 grid-rows-9 gap-1 h-full">
          <!-- プラン1: 左下 -->
          <div class="col-start-1 col-span-5 row-start-7 row-span-3 bg-white border-2 border-orange-300 rounded-lg shadow-sm p-2 flex flex-col justify-center">
            <p class="text-xs font-bold text-orange-700 mb-1">プラン1の名前</p>
            <p class="text-2xs text-gray-600 mb-1">プラン1の説明文</p>
            <p class="text-3xs text-gray-600 mb-1">ex:具体例</p>
          </div>
          <!-- プラン1: 追加情報 -->
          <div class="col-start-6 col-span-5 row-start-7 row-span-3 flex flex-col items-start justify-center gap-1">
            <div class="flex items-center gap-1">
              <div class="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-3xs text-gray-500">Logo</div>
              <div class="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-3xs text-gray-500">Logo</div>
            </div>
            <p class="text-xs text-gray-500 ml-2 underline mb-1">¥X,XXX〜</p>
            <p class="text-2xs text-gray-500 ml-2 mb-1">description</p>
          </div>
          <!-- プラン2: 中央 -->
          <div class="col-start-3 col-span-5 row-start-4 row-span-3 bg-white border-2 border-orange-400 rounded-lg shadow-sm p-2 flex flex-col justify-center">
            <p class="text-xs font-bold text-orange-700 mb-1">プラン2の名前</p>
            <p class="text-2xs text-gray-600 mb-1">プラン2の説明文</p>
            <p class="text-3xs text-gray-600 mb-1">ex:具体例</p>
          </div>
          <!-- プラン2: 追加情報 -->
          <div class="col-start-8 col-span-3 row-start-4 row-span-3 flex flex-col items-start justify-center gap-1">
            <p class="text-xs text-gray-500 ml-2 underline mb-1">¥XX,XXX〜</p>
            <p class="text-2xs text-gray-500 ml-2 mb-1">description</p>
          </div>
          <!-- プラン3: 右上 -->
          <div class="col-start-6 col-span-5 row-start-1 row-span-3 bg-white border-2 border-orange-500 rounded-lg shadow-sm p-2 flex flex-col justify-center">
            <p class="text-xs font-bold text-orange-700 mb-1">プラン3の名前</p>
            <p class="text-2xs text-gray-600 mb-1">プラン3の説明文</p>
            <p class="text-3xs text-gray-600 mb-1">ex:具体例</p>
          </div>
          <!-- プラン3: 追加情報（左側配置） -->
          <div class="col-start-1 col-span-5 row-start-1 row-span-3 flex flex-col items-end justify-center gap-1">
            <div class="flex items-center gap-1">
              <div class="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-3xs text-gray-500">Logo</div>
              <div class="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-3xs text-gray-500">Logo</div>
              <div class="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-3xs text-gray-500">Logo</div>
            </div>
            <p class="text-xs text-gray-500 mr-2 underline mb-1">¥XXX,XXX〜</p>
            <p class="text-2xs text-gray-500 mr-2 mb-1">description</p>
          </div>
        </div>
      </div>
      <div class="flex justify-between items-center text-2xs font-medium text-gray-500 pt-2">
        <span>X軸左端ラベル</span>
        <span class="text-xs font-bold text-gray-700">X軸</span>
        <span>X軸右端ラベル</span>
      </div>
    </div>
  </div>
</div>

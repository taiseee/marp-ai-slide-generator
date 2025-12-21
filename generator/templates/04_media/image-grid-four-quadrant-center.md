---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: ""
footer: ""
---

<!--
  4象限画像グリッド + 中央ロゴ（製品構成）
  2x2の画像グリッドで各コンポーネントを表示し、中央に製品イメージ

  JSON構造の例:
  {
    "type": "image-grid-four-quadrant-center",
    "data": {
      "centerImage": "path/to/product.png",
      "centerLabel": "製品名",
      "quadrants": [
        {
          "position": "top-left",
          "image": "path/to/image1.jpg",
          "label": "要素1"
        },
        {
          "position": "top-right",
          "image": "path/to/image2.jpg",
          "label": "要素2"
        },
        {
          "position": "bottom-left",
          "image": "path/to/image3.jpg",
          "label": "要素3"
        },
        {
          "position": "bottom-right",
          "image": "path/to/image4.jpg",
          "label": "要素4"
        }
      ]
    }
  }
-->

<div class="h-full relative bg-gray-50">
  <!-- 2x2グリッド -->
  <div class="grid grid-cols-2 grid-rows-2 h-full gap-1">
    <!-- 左上: 要素1 -->
    <div class="relative bg-gray-200">
      <div class="absolute inset-0 flex items-center justify-center">
        <span class="text-gray-500">画像プレースホルダー</span>
      </div>
      <div class="absolute bottom-4 left-4">
        <span class="text-blue-600 text-xl font-bold">要素1</span>
      </div>
    </div>
    <!-- 右上: 要素2 -->
    <div class="relative bg-gray-200">
      <div class="absolute inset-0 flex items-center justify-center">
        <span class="text-gray-500">画像プレースホルダー</span>
      </div>
      <div class="absolute top-4 left-1/2 transform -translate-x-1/2">
        <span class="text-blue-600 text-xl font-bold">要素2</span>
      </div>
    </div>
    <!-- 左下: 要素3 -->
    <div class="relative bg-gray-200">
      <div class="absolute inset-0 flex items-center justify-center">
        <span class="text-gray-500">画像プレースホルダー</span>
      </div>
      <div class="absolute bottom-4 left-4">
        <span class="text-blue-600 text-xl font-bold">要素3</span>
      </div>
    </div>
    <!-- 右下: 要素4 -->
    <div class="relative bg-gray-200">
      <div class="absolute inset-0 flex items-center justify-center">
        <span class="text-gray-500">画像プレースホルダー</span>
      </div>
      <div class="absolute bottom-4 right-4">
        <span class="text-blue-600 text-xl font-bold">要素4</span>
      </div>
    </div>
  </div>
  <!-- 中央のプロダクトイメージ -->
  <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
    <div class="flex flex-col items-center">
      <div class="relative w-48 h-32 bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="absolute inset-0 flex items-center justify-center">
          <span class="text-gray-400 text-sm">製品画像</span>
        </div>
        <!-- 画像下部キャプション -->
        <div class="absolute bottom-0 left-0 right-0 py-1 px-2">
        <p class="text-blue-600 text-xl font-bold text-center mb-2">製品名</p>
        </div>
      </div>
    </div>
  </div>
</div>

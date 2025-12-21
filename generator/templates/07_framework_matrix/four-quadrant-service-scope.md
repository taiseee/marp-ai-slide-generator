---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  4象限サービススコープ（柔軟版）

  JSON構造の例:
  {
    "type": "four-quadrant-service-scope",
    "data": {
      "title": "タイトル",
      "blueWord": "青強調ワード",
      "greenWord": "緑強調ワード",
      "leadCopy": "リードコピー",
      "yAxisTop": "縦軸上<br/>ラベル",
      "yAxisBottom": "縦軸下<br/>ラベル",
      "xAxisLeft": "横軸左ラベル",
      "xAxisRight": "横軸右ラベル",
      "quadrants": [
        {
          "label": "象限ラベル",
          "color": "blue",          // blue または green
          "highlighted": true,      // 選択状態（背景色付き）
          "items": [                // 複数アイテムがある場合（横並び表示）
            { "title": "サービス1", "description": "説明1", "highlighted": true },
            { "title": "サービス2", "description": "説明2" }
          ]
        },
        {
          "label": "象限ラベル",
          "color": "green",
          "items": [                // 単一アイテムの場合（通常表示）
            { "title": "サービス名", "description": "説明文" }
          ]
        },
        {
          "label": "象限ラベル",
          "color": "green",
          "subCategory": "サブカテゴリ",  // itemsを使わない従来形式も可
          "description": "説明文"
        }
      ]
    }
  }

  注意: items配列が1つの場合は通常レイアウト、2つ以上の場合は横並びレイアウトになります
-->

<!-- パターン1: 基本的な4象限（単一アイテム） -->
<h2 class="text-2xl font-bold text-gray-800">[[タイトル]]</h2>
<p class="text-base text-gray-600">
  <span class="font-bold text-blue-700">[[青強調ワード]]</span>×<span class="font-bold text-green-700">[[緑強調ワード]]</span>[[リードコピー]]
</p>
<div class="flex gap-3">
  <div class="flex flex-col justify-between text-2xs font-semibold text-gray-600 py-6">
    <span>[[縦軸上]]</span>
    <div class="flex-1 border border-gray-300 w-0 mx-4 my-2"></div>
    <span>[[縦軸下]]</span>
  </div>
  <div class="flex-1 flex flex-col gap-2">
    <div class="grid grid-cols-2 gap-4">
      <div class="rounded-2xl border border-blue-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-blue-700 mb-1">[[象限1ラベル（青）]]</p>
        <p class="text-sm font-semibold mb-1">[[象限1サブカテゴリ]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限1説明]]</p>
      </div>
      <div class="rounded-2xl border border-green-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限2ラベル（緑）]]</p>
        <p class="text-sm font-semibold mb-1">[[象限2サブカテゴリ]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限2説明]]</p>
      </div>
      <div class="rounded-2xl border border-green-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限3ラベル（緑）]]</p>
        <p class="text-sm font-semibold mb-1">[[象限3サブカテゴリ]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限3説明]]</p>
      </div>
      <div class="rounded-2xl border border-green-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限4ラベル（緑）]]</p>
        <p class="text-sm font-semibold mb-1">[[象限4サブカテゴリ]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限4説明]]</p>
      </div>
    </div>
    <div class="flex justify-between items-center text-2xs font-semibold text-gray-600">
      <span>[[横軸左]]</span>
      <div class="flex-1 border border-gray-300 mx-4"></div>
      <span>[[横軸右]]</span>
    </div>
  </div>
</div>

---

<!-- パターン2: 2列幅 + 複数アイテム + 選択状態 -->
<h2 class="text-2xl font-bold text-gray-800">[[タイトル]]</h2>
<p class="text-base text-gray-600">
  <span class="font-bold text-blue-700">[[青強調ワード]]</span>×<span class="font-bold text-green-700">[[緑強調ワード]]</span>[[リードコピー]]
</p>
<div class="flex gap-3">
  <div class="flex flex-col justify-between text-2xs font-semibold text-gray-600 py-6">
    <span>[[縦軸上]]</span>
    <div class="flex-1 border border-gray-300 w-0 mx-4 my-2"></div>
    <span>[[縦軸下]]</span>
  </div>
  <div class="flex-1 flex flex-col gap-2">
    <div class="grid grid-cols-2 gap-4">
      <!-- 複数アイテム + 選択状態（highlighted: true） -->
      <div class="rounded-2xl border border-blue-200 bg-blue-50 shadow-sm p-4">
        <p class="text-xs font-bold text-blue-700 mb-1">[[象限1ラベル（青・2列幅・選択状態）]]</p>
        <div class="flex gap-2">
          <div class="flex-1 bg-blue-50 rounded-xl">
            <p class="text-xs font-bold mb-1">[[アイテム1タイトル（選択中）]]</p>
            <p class="text-2xs text-gray-700 leading-snug">[[アイテム1説明]]</p>
          </div>
          <div class="border border-gray-300"></div>
          <div class="flex-1 bg-white">
            <p class="text-xs font-bold mb-1">[[アイテム2タイトル]]</p>
            <p class="text-2xs text-gray-700 leading-snug">[[アイテム2説明]]</p>
          </div>
        </div>
      </div>
      <!-- 複数アイテム（選択なし） -->
      <div class="rounded-2xl border border-green-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限2ラベル（緑・複数アイテム）]]</p>
        <div class="flex gap-2">
          <div class="flex-1 bg-white rounded-xl">
            <p class="text-xs font-bold mb-1">[[アイテム1タイトル]]</p>
            <p class="text-2xs text-gray-700 leading-snug">[[アイテム1説明]]</p>
          </div>
          <div class="border border-gray-300"></div>
          <div class="flex-1 bg-white rounded-xl">
            <p class="text-xs font-bold mb-1">[[アイテム2タイトル]]</p>
            <p class="text-2xs text-gray-700 leading-snug">[[アイテム2説明]]</p>
          </div>
        </div>
      </div>
      <!-- 単一アイテム + 選択状態（highlighted: true） -->
      <div class="rounded-2xl border border-green-200 bg-green-50 shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限3ラベル（緑・選択状態）]]</p>
        <p class="text-sm font-semibold mb-1">[[象限3サブカテゴリ]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限3説明]]</p>
      </div>
      <!-- 単一アイテム（選択なし） -->
      <div class="rounded-2xl border border-green-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限4ラベル（緑）]]</p>
        <p class="text-sm font-semibold mb-1">[[象限4サブカテゴリ]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[象限4説明]]</p>
      </div>
    </div>
    <div class="flex justify-between items-center text-2xs font-semibold text-gray-600">
      <span>[[横軸左]]</span>
      <div class="flex-1 border border-gray-300 mx-4"></div>
      <span>[[横軸右]]</span>
    </div>
  </div>
</div>

---

<!-- パターン3: 右上1アイテム・右下2アイテム（items配列の数で自動切替） -->
<h2 class="text-2xl font-bold text-gray-800">[[タイトル]]</h2>
<p class="text-base text-gray-600">
  <span class="font-bold text-blue-700">[[青強調ワード]]</span>×<span class="font-bold text-green-700">[[緑強調ワード]]</span>[[リードコピー]]
</p>
<div class="flex gap-3">
  <div class="flex flex-col justify-between text-2xs font-semibold text-gray-600 py-6">
    <span>[[縦軸上]]</span>
    <div class="flex-1 border border-gray-300 w-0 mx-4 my-2"></div>
    <span>[[縦軸下]]</span>
  </div>
  <div class="flex-1 flex flex-col gap-2">
    <div class="grid grid-cols-2 gap-4">
      <!-- 左上: 2アイテム（横並び表示） -->
      <div class="rounded-2xl border border-blue-200 bg-blue-50 shadow-sm p-4">
        <p class="text-xs font-bold text-blue-700 mb-1">[[象限1ラベル（青・2アイテム）]]</p>
        <div class="flex gap-2">
          <div class="flex-1 bg-blue-100 rounded-xl p-1">
            <p class="text-xs font-bold mb-1">[[アイテム1]]</p>
            <p class="text-2xs text-gray-700 leading-snug">[[説明1]]</p>
          </div>
          <div class="border border-gray-300"></div>
          <div class="flex-1">
            <p class="text-xs font-bold mb-1">[[アイテム2]]</p>
            <p class="text-2xs text-gray-700 leading-snug">[[説明2]]</p>
          </div>
        </div>
      </div>
      <!-- 右上: 1アイテム（通常表示） -->
      <div class="rounded-2xl border border-green-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限2ラベル（緑・1アイテム）]]</p>
        <p class="text-sm font-semibold mb-1">[[サービス名]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[説明文]]</p>
      </div>
      <!-- 左下: 1アイテム（通常表示） -->
      <div class="rounded-2xl border border-green-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限3ラベル（緑・1アイテム）]]</p>
        <p class="text-sm font-semibold mb-1">[[サービス名]]</p>
        <p class="text-2xs text-gray-700 leading-snug">[[説明文]]</p>
      </div>
      <!-- 右下: 2アイテム（横並び表示） -->
      <div class="rounded-2xl border border-green-200 bg-white shadow-sm p-4">
        <p class="text-xs font-bold text-green-700 mb-1">[[象限4ラベル（緑・2アイテム）]]</p>
        <div class="flex gap-2">
          <div class="flex-1">
            <p class="text-xs font-bold mb-1">[[アイテム1]]</p>
            <p class="text-2xs text-gray-700 leading-snug">[[説明1]]</p>
          </div>
          <div class="border border-gray-300"></div>
          <div class="flex-1">
            <p class="text-xs font-bold mb-1">[[アイテム2]]</p>
            <p class="text-2xs text-gray-700 leading-snug">[[説明2]]</p>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-between items-center text-2xs font-semibold text-gray-600">
      <span>[[横軸左]]</span>
      <div class="flex-1 border border-gray-300 mx-4"></div>
      <span>[[横軸右]]</span>
    </div>
  </div>
</div>

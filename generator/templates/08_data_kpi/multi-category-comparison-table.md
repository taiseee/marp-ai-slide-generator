---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  複数カテゴリ比較表コンポーネント
  2つのカテゴリに分けて製品/サービスを比較する表形式レイアウト。
  各カテゴリに複数の項目を配置し、行ごとに比較情報を表示。

  JSON構造の例:
  {
    "type": "multi-category-comparison-table",
    "data": {
      "title": "[タイトル]",
      "leftCategory": {
        "name": "[左カテゴリ名]",
        "products": [
          { "name": "[項目1]", "color": "blue", "width": "w-24" },
          { "name": "[項目2]", "color": "blue", "width": "w-24" }
        ]
      },
      "rightCategory": {
        "name": "[右カテゴリ名]",
        "products": [
          { "name": "[項目A]", "color": "green", "width": "w-20" },
          { "name": "[項目B]", "color": "green", "width": "w-20" },
          { "name": "[項目C]", "color": "green", "width": "w-16" },
          { "name": "[項目D]", "color": "green", "width": "w-20" }
        ]
      },
      "rows": [
        {
          "label": "[行ラベル1]",
          "compact": true,
          "leftValues": ["[値1]", "[値2]"],
          "rightValues": ["[値A]", "[値B]", "[値C]", "[値D]"]
        },
        {
          "label": "[行ラベル2]",
          "leftValues": ["[詳細値1]", "[詳細値2]"],
          "rightValues": ["[詳細A]", "[詳細B]", "[詳細C]", "[詳細D]"]
        },
        {
          "label": "[行ラベル3]",
          "compact": true,
          "leftColspan": 2,
          "leftValues": ["[結合値]"],
          "rightValues": ["[値A]", "[値B]", "[値C]", "[値D]"]
        }
      ],
      "footnote": "*[注釈]"
    }
  }

  パラメータ:
  - title: スライドタイトル
  - leftCategory.name: 左カテゴリ名
  - leftCategory.products: 左側の製品/サービス配列（name, color, width）
  - rightCategory.name: 右カテゴリ名
  - rightCategory.products: 右側の製品/サービス配列（name, color, width）
  - rows: 比較行の配列
    - label: 行ラベル
    - compact: true の場合、text-center text-2xs（短いテキスト向け）
    - leftValues: 左カテゴリの値配列
    - rightValues: 右カテゴリの値配列
    - leftColspan: 左側のセル結合数（オプション）
    - rightColspan: 右側のセル結合数（オプション）
  - footnote: 注釈（オプション）
  - color: "blue", "green", "gray" など
  - width: "w-16", "w-20", "w-24" など（Tailwind幅クラス）
-->

<!-- 複数カテゴリ比較表 -->
<div>
  <h2 class="text-2xl font-bold text-gray-800">[タイトル]</h2>
  <table class="w-full text-xs border-collapse table-fixed">
    <thead>
      <tr>
        <th class="p-1 w-12"></th>
        <th colspan="2" class="p-1 text-center border-b-2 border-gray-200">
          <span class="font-bold text-sm text-gray-800">[左カテゴリ名]</span>
        </th>
        <th colspan="4" class="p-1 text-center border-b-2 border-gray-200">
          <span class="font-bold text-sm text-gray-800">[右カテゴリ名]</span>
        </th>
      </tr>
      <tr>
        <th class="p-1 w-12"></th>
        <th class="p-1 text-center bg-blue-500 text-white text-2xs font-medium w-24">[項目1]</th>
        <th class="p-1 text-center bg-blue-500 text-white text-2xs font-medium w-24">[項目2]</th>
        <th class="p-1 text-center bg-green-600 text-white text-2xs font-medium w-20">[項目A]</th>
        <th class="p-1 text-center bg-green-600 text-white text-2xs font-medium w-20">[項目B]</th>
        <th class="p-1 text-center bg-green-600 text-white text-2xs font-medium w-16">[項目C]</th>
        <th class="p-1 text-center bg-green-600 text-white text-2xs font-medium w-20">[項目D]</th>
      </tr>
    </thead>
    <tbody class="align-top">
      <tr class="border-b border-gray-100">
        <td class="p-1 text-2xs text-gray-600 font-medium align-top">[行ラベル1]</td>
        <td class="p-1 text-center text-2xs align-top">[値1]</td>
        <td class="p-1 text-center text-2xs align-top">[値2]</td>
        <td class="p-1 text-center text-2xs align-top">[値A]</td>
        <td class="p-1 text-center text-2xs align-top">[値B]</td>
        <td class="p-1 text-center text-2xs align-top">[値C]</td>
        <td class="p-1 text-center text-2xs align-top">[値D]</td>
      </tr>
      <tr class="border-b border-gray-100">
        <td class="p-1 text-2xs text-gray-600 font-medium align-top">[行ラベル2]</td>
        <td class="p-1 text-3xs text-gray-600 align-top">[詳細値1]<br><span class="text-gray-500">[補足情報]</span></td>
        <td class="p-1 text-3xs text-gray-600 align-top">[詳細値2]</td>
        <td class="p-1 text-3xs text-gray-600 align-top">[詳細A]<br>[追加情報]</td>
        <td class="p-1 text-3xs text-gray-600 align-top">[詳細B]<br><span class="text-gray-400">[注記]</span></td>
        <td class="p-1 text-3xs text-gray-600 align-top">[詳細C]<br>[複数行]<br><span class="text-gray-400">[補足]</span></td>
        <td class="p-1 text-3xs text-gray-600 align-top">[詳細D]<br>[説明]</td>
      </tr>
      <tr class="border-b border-gray-100">
        <td class="p-1 text-2xs text-gray-600 font-medium align-top">[行ラベル3]</td>
        <td colspan="2" class="p-1 text-center text-2xs align-top">[結合値]</td>
        <td class="p-1 text-center text-2xs align-top">[値A]</td>
        <td class="p-1 text-center text-2xs align-top">[値B]</td>
        <td class="p-1 text-center text-2xs align-top">[値C]</td>
        <td class="p-1 text-center text-2xs align-top">[値D]</td>
      </tr>
    </tbody>
  </table>
  <div class="text-right text-3xs text-gray-400 mt-1">*[注釈]</div>
</div>

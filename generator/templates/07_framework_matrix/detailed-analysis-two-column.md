---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  詳細分析・結果説明スライド（2コラムレイアウト）

  JSON構造の例:
  {
    "type": "detailed-analysis-two-column",
    "data": {
      "title": "分析結果タイトル",
      "description": "分析概要の説明文（省略可）",
      "left": {
        "title": "主要発見1のタイトル",
        "description": "主要発見1の詳細説明文",
        "data": {
          "title": "関連データ・指標",
          "items": [
            { "label": "項目A", "value": "85%" },
            { "label": "項目B", "value": "120" },
            { "label": "項目C", "value": "+15%" }
          ]
        }
      },
      "right": {
        "title": "主要発見2のタイトル",
        "description": "主要発見2の詳細説明文",
        "factors": {
          "title": "関連要因・背景",
          "items": [
            "要因1の説明",
            "要因2の説明",
            "要因3の説明"
          ]
        }
      }
    }
  }
-->

<div class="h-screen">
  <div class="mb-1">
    <h2 class="text-2xl font-bold text-gray-800">[分析・結果タイトル]</h2>
  </div>
  <div class="mb-3">
    <p class="text-sm text-gray-700 leading-relaxed">
      [分析概要の説明文]データに基づく客観的な事実と、その背景にある要因について解説します。
    </p>
  </div>
  <div class="grid grid-cols-2 gap-6">
    <!-- 主要発見1 -->
    <div class="bg-white rounded-lg">
      <div class="flex items-center gap-2 text-xs font-medium text-green-700 mb-3">
        <i class="fa-solid fa-magnifying-glass-chart text-green-600"></i>
        <span>[主要項目タイトル]</span>
      </div>
      <p class="text-2xs text-gray-700 mb-3 leading-relaxed">
        [主要項目の詳細説明]具体的なデータや事実に基づく客観的な分析結果を記載します。
      </p>
      <div class="bg-green-50 p-3 rounded">
        <div class="flex items-center gap-2 text-2xs font-medium text-green-700 mb-2">
          <i class="fa-solid fa-chart-simple text-green-600"></i>
          <span>[関連データ・指標]</span>
        </div>
        <div class="grid grid-cols-3 gap-1 text-2xs">
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-2xs text-gray-600">[項目A]</div>
            <div class="font-bold">[数値]</div>
          </div>
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-2xs text-gray-600">[項目B]</div>
            <div class="font-bold">[数値]</div>
          </div>
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-2xs text-gray-600">[項目C]</div>
            <div class="font-bold">[数値]</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 主要発見2 -->
    <div class="bg-white rounded-lg">
      <div class="flex items-center gap-2 text-xs font-medium text-green-700 mb-3">
        <i class="fa-solid fa-lightbulb text-green-600"></i>
        <span>[補足項目タイトル]</span>
      </div>
      <p class="text-2xs text-gray-700 mb-3 leading-relaxed">
        [補足項目の詳細説明]追加の視点や詳細なデータ分析の結果を記載します。
      </p>
      <div class="bg-green-50 p-3 rounded">
        <div class="flex items-center gap-2 text-2xs font-medium text-green-700 mb-2">
          <i class="fa-solid fa-circle-nodes text-green-600"></i>
          <span>[関連要因・背景]</span>
        </div>
        <ul class="text-2xs space-y-1">
          <li class="flex items-start gap-2"><i class="fa-solid fa-check text-green-600 mt-0.5"></i><span>[要因1]</span></li>
          <li class="flex items-start gap-2"><i class="fa-solid fa-check text-green-600 mt-0.5"></i><span>[要因2]</span></li>
          <li class="flex items-start gap-2"><i class="fa-solid fa-check text-green-600 mt-0.5"></i><span>[要因3]</span></li>
        </ul>
      </div>
    </div>
  </div>
</div>

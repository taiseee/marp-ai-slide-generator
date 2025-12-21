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

<!-- 2カラム比較・メカニズム解説スライド -->

<div>
  <div>
    <h2 class="text-2xl font-bold text-gray-800">[比較・メカニズムタイトル]</h2>
  </div>
  <div>
    <p class="text-sm text-gray-600 leading-relaxed">
      [比較・メカニズムの概要説明]重要な発見や違いについてのサマリーを記載します。
    </p>
  </div>
  <div class="grid grid-cols-2 gap-6">
    <!-- メカニズム1 -->
    <div class="bg-white rounded-lg">
      <div class="flex items-center gap-2 text-2xs font-medium text-gray-500 mb-4">
        <i class="fa-solid fa-rocket text-blue-600"></i>
        <span>[アプローチAタイトル]</span>
      </div>
      <p class="text-3xs text-gray-700 mb-4 leading-relaxed">
        [アプローチAの詳細説明]理論的背景や結果についての詳しい解説を記載します。
      </p>
      <div class="bg-blue-50 p-3 rounded">
        <div class="flex items-center gap-2 text-3xs font-medium text-blue-700 mb-2">
          <i class="fa-solid fa-chart-line text-blue-600"></i>
          <span>[ポジティブな結果]</span>
        </div>
        <div class="grid grid-cols-3 gap-1 text-3xs">
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-3xs text-gray-600">[項目A]</div>
            <div class="font-bold">[結果値]</div>
          </div>
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-3xs text-gray-600">[項目B]</div>
            <div class="font-bold">[結果値]</div>
          </div>
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-3xs text-gray-600">[項目C]</div>
            <div class="font-bold">[結果値]</div>
          </div>
        </div>
        <div class="text-3xs text-center text-gray-600 mt-2">[総合効果サマリー]</div>
      </div>
    </div>
    <!-- メカニズム2 -->
    <div class="bg-white rounded-lg">
      <div class="flex items-center gap-2 text-2xs font-medium text-gray-500 mb-4">
        <i class="fa-solid fa-shield-halved text-green-600"></i>
        <span>[アプローチBタイトル]</span>
      </div>
      <p class="text-3xs text-gray-700 mb-4 leading-relaxed">
        [アプローチBの詳細説明]制約や課題についての詳細な分析を記載します。
      </p>
      <div class="bg-blue-50 p-3 rounded">
        <div class="flex items-center gap-2 text-3xs font-medium text-blue-700 mb-2">
          <i class="fa-solid fa-triangle-exclamation text-blue-600"></i>
          <span>[制約・課題の結果]</span>
        </div>
        <div class="grid grid-cols-3 gap-1 text-3xs">
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-3xs text-gray-600">[項目A]</div>
            <div class="font-bold">[結果値]</div>
          </div>
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-3xs text-gray-600">[項目B]</div>
            <div class="font-bold">[結果値]</div>
          </div>
          <div class="text-center bg-white p-1 rounded border">
            <div class="text-3xs text-gray-600">[項目C]</div>
            <div class="font-bold">[結果値]</div>
          </div>
        </div>
        <div class="text-3xs text-center text-gray-600 mt-2">[効果サマリー]</div>
      </div>
    </div>
  </div>
</div>

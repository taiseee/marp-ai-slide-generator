---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---

<!--
  推薦コメントスライド（左に写真、右にコメント）
  人物写真とロゴを左側に、引用コメントを右側に配置

  JSON構造の例:
  {
    "type": "testimonial-quote-photo-left",
    "data": {
      "title": "お客様の声",
      "personImage": "path/to/person.jpg",
      "personName": "山田 太郎 様",
      "personTitle": "代表取締役",
      "companyLogo": "path/to/logo.png",
      "quotes": [
        "導入から半年で業務効率が大幅に改善しました。",
        "サポート体制も充実しており、安心して利用できています。"
      ],
      "source": "2024年 導入事例インタビュー"
    }
  }
-->

<div class="h-full flex flex-col">
  <!-- タイトル（上部） -->
  <div class="mb-3">
    <p class="text-xl font-bold text-gray-800">お客様の声</p>
  </div>
  <!-- メインコンテンツ -->
  <div class="flex gap-4 flex-1 min-h-0">
    <!-- 左側: 人物写真とロゴ -->
    <div class="w-1/3 flex flex-col">
      <div class="flex-1 bg-gray-100 rounded-lg flex items-center justify-center min-h-0">
        <span class="text-gray-400 text-sm">人物写真</span>
      </div>
      <div class="mt-2 flex items-center gap-2">
        <div class="w-16 h-8 bg-gray-200 rounded flex items-center justify-center">
          <span class="text-gray-400 text-2xs">ロゴ</span>
        </div>
        <div>
          <p class="text-2xs text-gray-500">代表取締役</p>
          <p class="text-xs font-bold text-gray-800">山田 太郎 様</p>
        </div>
      </div>
    </div>
    <!-- 右側: コメント -->
    <div class="w-2/3 flex flex-col justify-center">
      <div class="space-y-2">
        <p class="text-sm text-gray-700 leading-relaxed">導入から半年で業務効率が大幅に改善しました。</p>
        <p class="text-sm text-gray-700 leading-relaxed">サポート体制も充実しており、安心して利用できています。</p>
      </div>
      <p class="text-2xs text-gray-400 mt-3">【出典】2024年 導入事例インタビュー</p>
    </div>
  </div>
</div>

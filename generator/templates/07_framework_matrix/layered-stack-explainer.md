---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "ここにHeaderが入ります。"
footer: "@deskrex.ai"
---
<!--
  layered-stack-explainer
  レイヤー積層スタックの説明

  JSON構造の例:
  {
    "type": "layered-stack-explainer",
    "data": {
      "title": "技術スタックの概要",
      "lead": "このシステムは5つのレイヤーで構成される技術スタックで実現されています。",
      "layers": [
        {
          "title": "5. レイヤー5",
          "description": "レイヤー5の説明文がここに入ります。",
          "icon": "fa-solid fa-window-maximize",
          "boxClass": "bg-blue-100 border-2 border-blue-400 text-blue-900",
          "iconBoxClass": "bg-white",
          "iconClass": "text-blue-600",
          "lineClass": "bg-blue-400",
          "labelClass": "text-blue-900"
        },
        {
          "title": "4. レイヤー4",
          "description": "レイヤー4の説明文がここに入ります。",
          "icon": "fa-solid fa-cube",
          "boxClass": "bg-gray-100 border border-gray-300 text-gray-800",
          "iconBoxClass": "bg-white",
          "iconClass": "text-gray-700",
          "lineClass": "bg-gray-300",
          "labelClass": "text-gray-800"
        },
        {
          "title": "3. レイヤー3",
          "description": "レイヤー3の説明文がここに入ります。",
          "icon": "fa-solid fa-diagram-project",
          "boxClass": "bg-gray-200 border border-gray-300 text-gray-800",
          "iconBoxClass": "bg-white",
          "iconClass": "text-gray-700",
          "lineClass": "bg-gray-300",
          "labelClass": "text-gray-800"
        },
        {
          "title": "2. レイヤー2",
          "description": "レイヤー2の説明文がここに入ります。",
          "icon": "fa-solid fa-microchip",
          "boxClass": "bg-gray-500 border border-gray-500 text-white",
          "iconBoxClass": "bg-gray-400",
          "iconClass": "text-white",
          "lineClass": "bg-gray-300",
          "labelClass": "text-white"
        },
        {
          "title": "1. レイヤー1",
          "description": "レイヤー1の説明文がここに入ります。",
          "icon": "fa-solid fa-robot",
          "boxClass": "bg-gray-800 border border-gray-800 text-white",
          "iconBoxClass": "bg-gray-700",
          "iconClass": "text-white",
          "lineClass": "bg-gray-300",
          "labelClass": "text-white"
        }
      ],
      "note": "各レイヤーを適切に組み合わせることで、システム全体が効果的に機能します。"
    }
  }
-->
<div class="h-screen">
  <div class="mb-4">
    <h1 class="text-2xl font-bold text-gray-900">技術スタックの概要</h1>
    <p class="text-base text-gray-700 mt-1">このシステムは5つのレイヤーで構成される技術スタックで実現されています。</p>
  </div>
  <div class="flex flex-col gap-1 mt-2">
    <div class="flex items-center gap-2">
      <div class="flex items-center gap-2 rounded-md px-2 py-1.5 w-52 bg-blue-100 border-2 border-blue-400 text-blue-900">
        <div class="w-6 h-6 rounded-md flex items-center justify-center bg-white">
          <i class="fa-solid fa-window-maximize text-xs text-blue-600"></i>
        </div>
        <div class="text-xs font-bold whitespace-nowrap text-blue-900">5. レイヤー5</div>
      </div>
      <div class="h-px w-8 bg-blue-400"></div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">レイヤー5の説明文がここに入ります。</div>
    </div>
    <div class="flex items-center gap-2">
      <div class="flex items-center gap-2 rounded-md px-2 py-1.5 w-52 bg-gray-100 border border-gray-300 text-gray-800">
        <div class="w-6 h-6 rounded-md flex items-center justify-center bg-white">
          <i class="fa-solid fa-cube text-xs text-gray-700"></i>
        </div>
        <div class="text-xs font-bold whitespace-nowrap text-gray-800">4. レイヤー4</div>
      </div>
      <div class="h-px w-8 bg-gray-300"></div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">レイヤー4の説明文がここに入ります。</div>
    </div>
    <div class="flex items-center gap-2">
      <div class="flex items-center gap-2 rounded-md px-2 py-1.5 w-52 bg-gray-200 border border-gray-300 text-gray-800">
        <div class="w-6 h-6 rounded-md flex items-center justify-center bg-white">
          <i class="fa-solid fa-diagram-project text-xs text-gray-700"></i>
        </div>
        <div class="text-xs font-bold whitespace-nowrap text-gray-800">3. レイヤー3</div>
      </div>
      <div class="h-px w-8 bg-gray-300"></div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">レイヤー3の説明文がここに入ります。</div>
    </div>
    <div class="flex items-center gap-2">
      <div class="flex items-center gap-2 rounded-md px-2 py-1.5 w-52 bg-gray-500 border border-gray-500 text-white">
        <div class="w-6 h-6 rounded-md flex items-center justify-center bg-gray-400">
          <i class="fa-solid fa-microchip text-xs text-white"></i>
        </div>
        <div class="text-xs font-bold whitespace-nowrap text-white">2. レイヤー2</div>
      </div>
      <div class="h-px w-8 bg-gray-300"></div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">レイヤー2の説明文がここに入ります。</div>
    </div>
    <div class="flex items-center gap-2">
      <div class="flex items-center gap-2 rounded-md px-2 py-1.5 w-52 bg-gray-800 border border-gray-800 text-white">
        <div class="w-6 h-6 rounded-md flex items-center justify-center bg-gray-700">
          <i class="fa-solid fa-robot text-xs text-white"></i>
        </div>
        <div class="text-xs font-bold whitespace-nowrap text-white">1. レイヤー1</div>
      </div>
      <div class="h-px w-8 bg-gray-300"></div>
      <div class="flex-1 text-2xs text-gray-700 leading-snug">レイヤー1の説明文がここに入ります。</div>
    </div>
  </div>
  <p class="text-2xs text-gray-700 mt-2">各レイヤーを適切に組み合わせることで、システム全体が効果的に機能します。</p>
</div>

---
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "Marp AI Slide Generator"
footer: "@deskrex.ai"
style: |
  section.title {
    background: linear-gradient(135deg, #E0F7FA, #E8F5E9, #F0F4C3);
  }
---
<!-- _class: title -->
<!-- タイトルスライド -->
<div class="flex flex-col gap-4">
  <div class="flex flex-col gap-1">
    <div class="text-base text-gray-600">Generate beautiful, on-brand slides just by writing JSON</div>
    <div class="text-3xl font-bold">Marp AI Slide Generator</div>
  </div>
  <div class="flex flex-col gap-1">
    <div class="text-base">Deskrex</div>
    <div class="text-xs">@itarutomy</div>
  </div>
  <div class="text-xs">2025.12</div>
</div>

---
<!-- _class: title -->
<!-- セクション区切り（番号付き） -->
<div class="relative h-screen">
  <!-- 章番号 -->
  <div class="absolute left-16 top-40 transform -translate-y-1/2">
    <div class="text-4xl font-bold text-gray-800">01</div>
  </div>
  <!-- タイトル部分 -->
  <div class="absolute right-0 top-40 transform -translate-y-1/2">
    <div class="bg-white rounded-3xl px-8 py-8 w-100 h-60 flex items-center justify-center">
      <h1 class="text-5xl font-bold text-gray-800">Challenges</h1>
    </div>
  </div>
</div>

---
<!-- _class: no-header -->
<div class="h-full flex flex-col">
  <!-- Title -->
  <h2 class="text-xl font-bold text-gray-800">Two Barriers in Creating Presentations</h2>
  <!-- Main Content -->
  <div class="flex-1 flex items-center justify-center">
    <div class="grid grid-cols-3 gap-4 w-full max-w-5xl">
      <!-- Left Persona -->
      <div class="flex flex-col items-center">
        <!-- Icon/Image -->
        <div class="mb-2">
          <i class="fa-solid fa-palette fa-2x text-gray-600"></i>
        </div>
        <!-- Persona Label -->
        <div class="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-2">
          Design
        </div>
        <!-- Challenge Cards -->
        <div class="w-full space-y-2">
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">Design sense required</p>
          </div>
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">Rebuilding from scratch every time</p>
          </div>
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">Difficult to unify formats</p>
          </div>
        </div>
      </div>
      <!-- Center Categories -->
      <div class="flex flex-col items-center justify-center">
        <div class="bg-white border-2 border-gray-300 rounded-lg px-4 py-1 my-4">
          <span class="text-sm font-bold text-gray-700">Challenges</span>
        </div>
        <div class="flex flex-col justify-between h-full py-10">
          <div class="text-center">
            <span class="text-base font-bold text-gray-600">Skills</span>
          </div>
          <div class="text-center">
            <span class="text-base font-bold text-gray-600">Time</span>
          </div>
          <div class="text-center">
            <span class="text-base font-bold text-gray-600">Quality</span>
          </div>
        </div>
      </div>
      <!-- Right Persona -->
      <div class="flex flex-col items-center">
        <!-- Icon/Image -->
        <div class="mb-2">
          <i class="fa-solid fa-clock fa-2x text-gray-600"></i>
        </div>
        <!-- Persona Label -->
        <div class="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-2">
          Efficiency
        </div>
        <!-- Challenge Cards -->
        <div class="w-full space-y-2">
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">CSS knowledge essential</p>
          </div>
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">Time-consuming to create</p>
          </div>
          <div class="bg-gray-100 rounded-lg p-3 text-center">
            <p class="text-xs text-gray-700">Major rework for revisions</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

---
<!-- _class: title -->
<!-- セクション区切り（番号付き） -->
<div class="relative h-screen">
  <!-- 章番号 -->
  <div class="absolute left-16 top-40 transform -translate-y-1/2">
    <div class="text-4xl font-bold text-gray-800">02</div>
  </div>
  <!-- タイトル部分 -->
  <div class="absolute right-0 top-40 transform -translate-y-1/2">
    <div class="bg-white rounded-3xl px-8 py-8 w-100 h-60 flex items-center justify-center">
      <h1 class="text-5xl font-bold text-gray-800">Solution</h1>
    </div>
  </div>
</div>

---
<!-- 単一画像の詳細紹介スライド -->
<div class="flex flex-col h-full">
  <!-- メインタイトルとサブタイトル -->
  <div>
    <h2 class="text-2xl font-bold text-gray-800">Marp AI Slide Generator</h2>
    <p class="text-sm text-gray-600 mt-1">Auto-generate professional slides from JSON with AI agent integration</p>
  </div>
  <!-- 中央に大きな画像の表示 -->
  <div class="flex-1 flex items-center justify-center">
    <img src="images/json_to_slide.png" alt="JSON code to slide conversion image" class="  object-contain">
  </div>
</div>

---
<div class="flex flex-col gap-4">
  <div>
    <h2 class="text-2xl font-bold text-gray-800">3 Key Features</h2>
  </div>
  <div class="grid grid-cols-3 gap-6">
    <div class="flex flex-col items-center py-2">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">JSON Definition</div>
      <div class="w-20 h-20 rounded-full bg-text-blue-600-100 border-2 border-text-blue-600-300 flex items-center justify-center mb-3">
        <i class="fa-solid fa-fa-solid fa-code text-3xl text-text-blue-600-600"></i>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">No need to write Markdown directly. Just pass data as JSON to complete slides</p>
    </div>
    <div class="flex flex-col items-center py-2">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">AI Integration</div>
      <div class="w-20 h-20 rounded-full bg-text-green-600-100 border-2 border-text-green-600-300 flex items-center justify-center mb-3">
        <i class="fa-solid fa-fa-solid fa-robot text-3xl text-text-green-600-600"></i>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">Auto-generate with AI agents like Claude Code, Cursor, and GPT</p>
    </div>
    <div class="flex flex-col items-center py-2">
      <div class="text-base font-bold text-gray-800 mb-2 text-center">30+ Templates</div>
      <div class="w-20 h-20 rounded-full bg-text-purple-600-100 border-2 border-text-purple-600-300 flex items-center justify-center mb-3">
        <i class="fa-solid fa-fa-solid fa-layer-group text-3xl text-text-purple-600-600"></i>
      </div>
      <p class="text-xs text-gray-600 text-center leading-relaxed">Rich templates including timelines, comparison tables, and process flows</p>
    </div>
  </div>
</div>

---
<!-- _class: title -->
<!-- セクション区切り（番号付き） -->
<div class="relative h-screen">
  <!-- 章番号 -->
  <div class="absolute left-16 top-40 transform -translate-y-1/2">
    <div class="text-4xl font-bold text-gray-800">03</div>
  </div>
  <!-- タイトル部分 -->
  <div class="absolute right-0 top-40 transform -translate-y-1/2">
    <div class="bg-white rounded-3xl px-8 py-8 w-100 h-60 flex items-center justify-center">
      <h1 class="text-5xl font-bold text-gray-800">Features</h1>
    </div>
  </div>
</div>

---
<!-- ステップタイムラインスライド（動的ステップ数対応） -->
<div class="flex flex-col h-full">
  <h1 class="text-2xl font-bold text-gray-800 mb-2">Basic Workflow</h1>
  <p class="text-xs text-gray-500 mb-8">3 steps from JSON creation to PDF/PPTX output</p>
  <!-- タイムライン -->
  <div class="flex-1 flex items-center px-12">
    <div class="w-full relative">
      <!-- ライン -->
      <div class="absolute top-6 left-0 right-0 h-1 bg-gray-200 rounded"></div>
      <!-- ステップ -->
      <div class="flex relative gap-4">
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">1</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">Create JSON</div>
            <div class="text-xs text-gray-500 mt-1">Just ask AI to do it</div>
          </div>
        </div>
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">2</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">Generate Markdown</div>
            <div class="text-xs text-gray-500 mt-1">Auto-convert with md_build.js</div>
          </div>
        </div>
        <div class="flex-1 flex flex-col items-center min-w-0">
          <div class="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center shadow-md z-10">
            <span class="text-white font-bold">3</span>
          </div>
          <div class="mt-4 text-center">
            <div class="text-sm font-bold text-gray-800">Export to PDF/PPTX</div>
            <div class="text-xs text-gray-500 mt-1">Convert with pdf_build.sh</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

---
<h2 class="text-lg font-bold text-gray-800 mb-1">Traditional Method vs Marp AI Slide Generator</h2>
<div class="grid grid-cols-2 gap-3 mb-2">
  <!-- 左 -->
  <div class="bg-white rounded-lg p-3 border border-gray-300">
    <div class="flex items-center gap-2 mb-2 pb-1 border-b border-gray-200">
      <i class="fa-solid fa-file-powerpoint text-blue-600 text-base"></i>
      <span class="text-xs font-bold text-gray-800">Traditional Slide Creation</span>
    </div>
    <ul class="space-y-0.5 list-disc list-inside">
      <li class="text-2xs text-gray-700">Open PowerPoint and create from scratch</li>
      <li class="text-2xs text-gray-700">Manually adjust design</li>
      <li class="text-2xs text-gray-700">Inconsistent formats</li>
      <li class="text-2xs text-gray-700">Time-consuming revisions</li>
    </ul>
  </div>
  <!-- 右 -->
  <div class="bg-white rounded-lg p-3 border border-gray-300">
    <div class="flex items-center gap-2 mb-2 pb-1 border-b border-gray-200">
      <i class="fa-solid fa-wand-magic-sparkles text-blue-600 text-base"></i>
      <span class="text-xs font-bold text-gray-800">Marp AI Slide Generator</span>
    </div>
    <ul class="space-y-0.5 list-disc list-inside">
      <li class="text-2xs text-gray-700">Just tell AI the content</li>
      <li class="text-2xs text-gray-700">Unified design with templates</li>
      <li class="text-2xs text-gray-700">Brand guideline compliant</li>
      <li class="text-2xs text-gray-700">Edit JSON for instant updates</li>
    </ul>
  </div>
</div>
<!-- 矢印 -->
<div class="flex justify-center mb-1">
  <i class="fa-solid fa-arrow-down text-gray-400 text-lg"></i>
</div>
<!-- 結論 -->
<div class="bg-gray-50 rounded-lg p-3 border border-green-300">
  <div class="flex items-center gap-2 mb-1">
    <i class="fa-solid fa-rocket text-green-600 text-base"></i>
    <span class="text-xs font-bold text-gray-800">Benefits</span>
  </div>
  <ul class="grid grid-cols-3 gap-2 list-disc list-inside">
    <li class="text-2xs text-gray-700">Drastically reduce creation time</li>
    <li class="text-2xs text-gray-700">Consistent design quality</li>
    <li class="text-2xs text-gray-700">Pro-quality slides for everyone</li>
  </ul>
</div>

---
<!-- 単一画像の詳細紹介スライド -->
<div class="flex flex-col h-full">
  <!-- メインタイトルとサブタイトル -->
  <div>
    <h2 class="text-2xl font-bold text-gray-800">JSON Structure Example</h2>
    <p class="text-sm text-gray-600 mt-1">Composed of two sections: meta and slides</p>
  </div>
  <!-- 中央に大きな画像の表示 -->
  <div class="flex-1 flex items-center justify-center">
    <img src="images/json_structure.png" alt="JSON structure example" class="w-5/10  object-contain">
  </div>
</div>

---
<!-- _class: title -->
<!-- セクション区切り（番号付き） -->
<div class="relative h-screen">
  <!-- 章番号 -->
  <div class="absolute left-16 top-40 transform -translate-y-1/2">
    <div class="text-4xl font-bold text-gray-800">04</div>
  </div>
  <!-- タイトル部分 -->
  <div class="absolute right-0 top-40 transform -translate-y-1/2">
    <div class="bg-white rounded-3xl px-8 py-8 w-100 h-60 flex items-center justify-center">
      <h1 class="text-5xl font-bold text-gray-800">Templates</h1>
    </div>
  </div>
</div>

---
<!-- 6つのモジュール概要スライド -->
<div>
  <div class="mb-4">
    <h2 class="text-2xl font-bold text-gray-800">Available Template Categories (30+ types)</h2>
  </div>
  <div class="grid grid-cols-2 gap-2">
    <!-- 左列 -->
    <div class="space-y-1">
      <div class="bg-gray-50 p-1 rounded border-l-2 border-gray-400">
        <div class="flex items-center mb-0.5">
          <div class="bg-gray-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-2xs font-bold mr-2">01</div>
          <h3 class="text-2xs font-bold text-gray-800">Core</h3>
        </div>
        <p class="text-3xs text-gray-700">Title, section dividers, table of contents, closing</p>
      </div>
      <div class="bg-gray-50 p-1 rounded border-l-2 border-gray-400">
        <div class="flex items-center mb-0.5">
          <div class="bg-gray-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-2xs font-bold mr-2">02</div>
          <h3 class="text-2xs font-bold text-gray-800">Identity</h3>
        </div>
        <p class="text-3xs text-gray-700">Company overview, profile, product introduction</p>
      </div>
      <div class="bg-gray-50 p-1 rounded border-l-2 border-gray-400">
        <div class="flex items-center mb-0.5">
          <div class="bg-gray-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-2xs font-bold mr-2">03</div>
          <h3 class="text-2xs font-bold text-gray-800">Case Study</h3>
        </div>
        <p class="text-3xs text-gray-700">Case studies, quotes, testimonials</p>
      </div>
    </div>
    <!-- 右列 -->
    <div class="space-y-1">
      <div class="bg-gray-50 border-l-2 border-gray-400 p-1 rounded">
        <div class="flex items-center mb-0.5">
          <div class="bg-gray-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-2xs font-bold mr-2">04</div>
          <h3 class="text-2xs font-bold text-gray-800">Media</h3>
        </div>
        <p class="text-3xs text-gray-700">Image grids, galleries, video embeds</p>
      </div>
      <div class="bg-gray-50 border-l-2 border-gray-400 p-1 rounded">
        <div class="flex items-center mb-0.5">
          <div class="bg-gray-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-2xs font-bold mr-2">05</div>
          <h3 class="text-2xs font-bold text-gray-800">Comparison</h3>
        </div>
        <p class="text-3xs text-gray-700">Before/After, 2-axis comparison, current vs target</p>
      </div>
      <div class="bg-gray-50 border-l-2 border-gray-400 p-1 rounded">
        <div class="flex items-center mb-0.5">
          <div class="bg-gray-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-2xs font-bold mr-2">06</div>
          <h3 class="text-2xs font-bold text-gray-800">Process</h3>
        </div>
        <p class="text-3xs text-gray-700">Flowcharts, timelines, step-by-step</p>
      </div>
    </div>
  </div>
</div>

---
<!-- _class: title -->
<!-- セクション区切り（番号付き） -->
<div class="relative h-screen">
  <!-- 章番号 -->
  <div class="absolute left-16 top-40 transform -translate-y-1/2">
    <div class="text-4xl font-bold text-gray-800">05</div>
  </div>
  <!-- タイトル部分 -->
  <div class="absolute right-0 top-40 transform -translate-y-1/2">
    <div class="bg-white rounded-3xl px-8 py-8 w-100 h-60 flex items-center justify-center">
      <h1 class="text-5xl font-bold text-gray-800">AI Integration</h1>
    </div>
  </div>
</div>

---
<!-- 3ステップアプローチ -->
<h2 class="text-xl font-bold text-gray-800 mb-2">How to Integrate with AI Agents</h2>
<div class="flex items-center gap-2">
  <div class="bg-white border border-gray-200 p-3 rounded-lg flex-1">
    <div class="text-center">
      <div class="text-3xs text-gray-500">STEP</div>
      <div class="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-1">
        <span class="text-white text-sm font-bold">01</span>
      </div>
      <div class="text-xs font-semibold text-gray-800 mb-1">Load CLAUDE.md</div>
      <p class="text-2xs text-gray-600 text-left">Detailed instructions included that Claude Code can understand (AGENTS.md also available for Codex)</p>
    </div>
  </div>
  <div class="text-lg text-gray-400"><i class="fa-solid fa-arrow-right"></i></div>
  <div class="bg-white border border-gray-200 p-3 rounded-lg flex-1">
    <div class="text-center">
      <div class="text-3xs text-gray-500">STEP</div>
      <div class="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-1">
        <span class="text-white text-sm font-bold">02</span>
      </div>
      <div class="text-xs font-semibold text-gray-800 mb-1">Request in Natural Language</div>
      <p class="text-2xs text-gray-600 text-left">Just say 'Create this presentation' and AI generates the JSON</p>
    </div>
  </div>
  <div class="text-lg text-gray-400"><i class="fa-solid fa-arrow-right"></i></div>
  <div class="bg-gray-100 border-2 border-gray-800 p-3 rounded-lg flex-1">
    <div class="text-center">
      <div class="text-3xs text-gray-500">STEP</div>
      <div class="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-1">
        <span class="text-white text-sm font-bold">03</span>
      </div>
      <div class="text-xs font-semibold text-gray-800 mb-1">Auto Build</div>
      <p class="text-2xs text-gray-600 text-left">AI selects templates and outputs slides with consistent design</p>
    </div>
  </div>
</div>

---
<!-- 2カラム アイコン付きリスト -->
<div class="h-screen">
  <div class="mb-2">
    <h2 class="text-2xl font-bold text-gray-900">Supported AI Agents</h2>
    <p class="text-base text-gray-700">Compatible with development environments and chat AI</p>
  </div>
  <div class="grid grid-cols-2 gap-6">
    <div class="space-y-2">
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <i class="fa-solid fa-terminal text-blue-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">Claude Code</div>
          <div class="text-3xs text-gray-600 leading-snug">Anthropic Official CLI</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <i class="fa-solid fa-code text-blue-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">Cursor</div>
          <div class="text-3xs text-gray-600 leading-snug">AI Code Editor</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center">
          <i class="fa-solid fa-window-maximize text-blue-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">Windsurf</div>
          <div class="text-3xs text-gray-600 leading-snug">Codeium's Editor</div>
        </div>
      </div>
    </div>
    <div class="space-y-2">
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
          <i class="fa-solid fa-gem text-green-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">Gemini</div>
          <div class="text-3xs text-gray-600 leading-snug">Google AI</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
          <i class="fa-solid fa-comment-dots text-green-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">ChatGPT</div>
          <div class="text-3xs text-gray-600 leading-snug">OpenAI</div>
        </div>
      </div>
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
          <i class="fa-solid fa-robot text-green-600"></i>
        </div>
        <div>
          <div class="text-sm font-semibold text-gray-800 leading-snug">Other LLMs</div>
          <div class="text-3xs text-gray-600 leading-snug">CLAUDE.md/AGENTS.md compatible</div>
        </div>
      </div>
    </div>
  </div>
</div>

---
<!-- 単一画像の詳細紹介スライド -->
<div class="flex flex-col h-full">
  <!-- メインタイトルとサブタイトル -->
  <div>
    <h2 class="text-2xl font-bold text-gray-800">Image Generation Integration (nano-banana)</h2>
    <p class="text-sm text-gray-600 mt-1">Auto-generate slide images using Gemini API</p>
  </div>
  <!-- 中央に大きな画像の表示 -->
  <div class="flex-1 flex items-center justify-center">
    <img src="images/ai_image_generation.png" alt="AI image generation integration concept" class="w-7/10  object-contain">
  </div>
</div>

---
<!-- _class: title -->
<!-- セクション区切り（番号付き） -->
<div class="relative h-screen">
  <!-- 章番号 -->
  <div class="absolute left-16 top-40 transform -translate-y-1/2">
    <div class="text-4xl font-bold text-gray-800">06</div>
  </div>
  <!-- タイトル部分 -->
  <div class="absolute right-0 top-40 transform -translate-y-1/2">
    <div class="bg-white rounded-3xl px-8 py-8 w-100 h-60 flex items-center justify-center">
      <h1 class="text-5xl font-bold text-gray-800">Tech Stack</h1>
    </div>
  </div>
</div>

---
<!-- 4列グリッド分析フレームワークスライド -->
<div class="mb-4">
  <h2 class="text-xl font-semibold text-gray-900 tracking-tight">Technology Stack</h2>
</div>
<div class="grid grid-cols-4 gap-3">
  <div class="bg-gray-50 rounded-2xl p-4 flex flex-col">
    <div class="flex items-center gap-2 mb-3">
      <i class="fa-solid fa-file-powerpoint fa-lg text-gray-700"></i>
      <span class="text-2xs font-semibold text-gray-900">Marp</span>
    </div>
    <p class="text-3xs text-gray-700 leading-relaxed">Generate slides from Markdown. Supports PDF/PPTX/HTML output. VS Code preview integration.</p>
  </div>
  <div class="bg-gray-50 rounded-2xl p-4 flex flex-col">
    <div class="flex items-center gap-2 mb-3">
      <i class="fa-solid fa-palette fa-lg text-gray-700"></i>
      <span class="text-2xs font-semibold text-gray-900">Tailwind CSS</span>
    </div>
    <p class="text-3xs text-gray-700 leading-relaxed">Utility-first CSS. Responsive support. Fully customizable.</p>
  </div>
  <div class="bg-gray-50 rounded-2xl p-4 flex flex-col">
    <div class="flex items-center gap-2 mb-3">
      <i class="fa-solid fa-icons fa-lg text-gray-700"></i>
      <span class="text-2xs font-semibold text-gray-900">Font Awesome</span>
    </div>
    <p class="text-3xs text-gray-700 leading-relaxed">1000+ icons. Adjustable size and color. Professional appearance.</p>
  </div>
  <div class="bg-gray-50 rounded-2xl p-4 flex flex-col">
    <div class="flex items-center gap-2 mb-3">
      <i class="fa-solid fa-diagram-project fa-lg text-gray-700"></i>
      <span class="text-2xs font-semibold text-gray-900">Mermaid</span>
    </div>
    <p class="text-3xs text-gray-700 leading-relaxed">Generate flowcharts, sequence diagrams, and Gantt charts from text.</p>
  </div>
</div>

---
<!-- _class: title -->
<!-- セクション区切り（番号付き） -->
<div class="relative h-screen">
  <!-- 章番号 -->
  <div class="absolute left-16 top-40 transform -translate-y-1/2">
    <div class="text-4xl font-bold text-gray-800">07</div>
  </div>
  <!-- タイトル部分 -->
  <div class="absolute right-0 top-40 transform -translate-y-1/2">
    <div class="bg-white rounded-3xl px-8 py-8 w-100 h-60 flex items-center justify-center">
      <h1 class="text-5xl font-bold text-gray-800">Getting Started</h1>
    </div>
  </div>
</div>

---
<!-- 行形式チェックリストスライド -->
<h2 class="text-2xl font-bold text-gray-800 mb-1">Setup Steps</h2>
<p class="text-base text-gray-600 mb-2">Start in 4 steps</p>
<div class="space-y-1">
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">1</span>
      <span class="text-xs text-gray-800">git clone https://github.com/itarutomy97/marp-ai-slide-generator</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">2</span>
      <span class="text-xs text-gray-800">npm install to install dependencies</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">3</span>
      <span class="text-xs text-gray-800">node generator/md_build.js projects/sample/slides.json to generate sample</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">4</span>
      <span class="text-xs text-gray-800">./generator/pdf_build.sh to convert to PDF</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
</div>

---
<!-- 行形式チェックリストスライド -->
<h2 class="text-2xl font-bold text-gray-800 mb-1">VS Code Preview Setup</h2>
<div class="space-y-1">
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">1</span>
      <span class="text-xs text-gray-800">Install Marp for VS Code extension</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">2</span>
      <span class="text-xs text-gray-800">Add ./theme/deskrex.css to Marp: Themes in settings</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
  <div class="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-1.5">
    <div class="flex items-center gap-2">
      <span class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xs font-bold">3</span>
      <span class="text-xs text-gray-800">Open .marp.md file and click preview icon</span>
    </div>
    <i class="fa-regular fa-square text-gray-400 text-sm"></i>
  </div>
</div>

---
<!-- _class: title -->
<!-- セクション区切り（番号付き） -->
<div class="relative h-screen">
  <!-- 章番号 -->
  <div class="absolute left-16 top-40 transform -translate-y-1/2">
    <div class="text-4xl font-bold text-gray-800">08</div>
  </div>
  <!-- タイトル部分 -->
  <div class="absolute right-0 top-40 transform -translate-y-1/2">
    <div class="bg-white rounded-3xl px-8 py-8 w-100 h-60 flex items-center justify-center">
      <h1 class="text-5xl font-bold text-gray-800">Summary</h1>
    </div>
  </div>
</div>

---
<!-- 3列統計情報（アイコン付きカード） -->
<div class="h-full p-6">
  <h2 class="text-xl font-bold text-gray-800 text-center mb-6">Value of Marp AI Slide Generator</h2>
  <div class="flex gap-6 justify-center">
    <div class="w-64 bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
      <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fa-solid fa-bolt text-blue-500 text-2xl"></i>
      </div>
      <p class="text-sm text-gray-600 mb-2">Faster Creation</p>
      <p class="text-4xl font-bold text-gray-800">10x<span class="text-lg text-blue-500"></span></p>
    </div>
    <div class="w-64 bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
      <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fa-solid fa-palette text-green-500 text-2xl"></i>
      </div>
      <p class="text-sm text-gray-600 mb-2">Templates</p>
      <p class="text-4xl font-bold text-gray-800">30+<span class="text-lg text-blue-500"></span></p>
    </div>
    <div class="w-64 bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
      <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fa-solid fa-code-branch text-purple-500 text-2xl"></i>
      </div>
      <p class="text-sm text-gray-600 mb-2">Open Source</p>
      <p class="text-4xl font-bold text-gray-800">OSS<span class="text-lg text-blue-500"></span></p>
    </div>
  </div>
</div>

---
<!-- _class: title -->
<!-- 終了スライド -->
<div>
  <div class="absolute bottom-12 left-8 flex items-center space-x-4">
    <div class="text-2xl font-medium text-gray-700">Thank You</div>
  </div>
  <div class="absolute bottom-6 left-8 text-sm text-gray-500">github.com/itarutomy97/marp-ai-slide-generator</div>
</div>

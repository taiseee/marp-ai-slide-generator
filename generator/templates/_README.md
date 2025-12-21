# Marp Component Catalog

Reusable Marp components for presentation creation.

---

## Category Overview

Templates are managed as pairs: `generator/templates/<category>/<name>.hbs` and `generator/templates/<category>/<name>.md`.

### 1. Opening / Section Dividers / Closing (`01_core`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `title-cover` | Presentation cover | Addressee, main title, subtitle, description, company name, presenter, service name, date | Gradient background with logo |
| `table-of-contents` | Presentation outline | Numbered list format TOC, supports up to 3 chapters | Left side gradient bar decoration |
| `section-major` | Major section divider | Large chapter number (left) and title (right white box) | Title class background (gradient) |
| `section-minor` | Minor section divider | Title and subtitle positioned bottom-left | Title class background (gradient) |
| `thank-you` | Presentation closing | Simple thank you message | Logo and text combination, bottom-left |

### 2. Company / Person / Project Introduction (`02_identity`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `company-overview` | Company info display | Logo, service name, company name, info table | 2-column layout, blue border accent |
| `profile` | Speaker/representative intro | Position, company, name, SNS, bio paragraphs | 2-column (text + photo), circular photo frame |
| `product-hero-split` | Service/product hero | Left: text info (logo, service name, tagline, description) | Right: product image, gradient background |
| `product-hero-split-dual-logo` | Partnership/multi-brand | Extended product-hero-split, multiple logos side by side | Left text + right image, multi-logo support |

### 3. Case Studies / Testimonials (`03_case_study`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `case-study-split` | Detailed case study | Left: text (title, tags, challenge, solution, results), image position configurable | Right: full-bleed image, accent color selectable |
| `single-case-detailed-split-with-image` | Detailed feature description | Large image + detailed description (200-300 chars), adjustable image ratio | 2-column (1:1 image:description) |
| `two-case-vertical-with-image` | Parallel case comparison | Two cases displayed vertically, short descriptions (~100 chars) | Unified format: image, title, link, description |
| `testimonial-quote-photo-left` | Photo left, comment right | Person photo, logo, position, multiple quotes | 2-column with title |
| `testimonial-quote-big-quote` | Large quote display | Single quote displayed large, highlight support | Quote decoration, speaker info |
| `testimonial-quote-grid-cards` | Multiple testimonial grid | Up to 4 comment cards in 2x2 grid | Star rating, icon image support |

### 4. Images / Media (`04_media`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `centered-image` | Emphasize charts/photos | Title and subtitle | Large centered image |
| `centered-image-with-annotations` | Image with annotations | Center image, left/right annotations, connectable lines | 3-column (annotation-image-annotation) |
| `only-image` | Full screenshot/diagram | Image only, no title/text, optional center text overlay | Full-screen image |
| `image-overlay-split-problem` | Problem statement with image | Left/right split for image and problem text | Left image, right problem text |
| `image-grid` | Logo gallery, team photos | Multiple images in grid, configurable columns/gap/border | Image or text-only display |
| `image-grid-four-quadrant-center` | Product components | 2x2 image grid with center product image | 4 quadrants + center logo |
| `categorized-image-grid` | Tech stack, partners, tools | Images/logos organized by category | Flexible row-based column layout |
| `image-gallery-grid-three-stack` | Labeled image grid | 3 images stacked per column with bottom label | Highlight column support |
| `two-grid-image-text` | Two-element comparison | 2-column grid for image + description | Footer with contact link |
| `image-arrow-step-row-light` | Horizontal image steps | Image cards connected by arrows with labels | Light background, arrow connections |
| `image-vertical-timeline-two-by-two-gallery` | Timeline + 2x2 gallery | Left: history list, right: 2x2 image grid | 2-column layout |
| `video` | Demo/tutorial video embed | Video playback in slide | controls, autoplay, loop, muted options |

### 5. Comparison / Contrast (`05_comparison`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `current-vs-target` | Before/after, ideal vs reality | Current challenges vs target comparison | 2-column grid, gray background boxes |
| `before-after-comparison-split` | Before/after metrics | Before/After labels with large numbers | Center arrow button |
| `before-after-comparison-split-titled` | Titled before/after | Title and numbers top/bottom | Gradient split |
| `before-after-comparison-card-light` | Light card-style comparison | Labels, numbers, descriptions in cards | Light background, blue highlight |
| `before-after-comparison-metrics-dual` | Two-company metrics | Market cap, PSR, multiple indicators | Left/right cards with images and metrics |
| `two-value-axes` | Two value propositions | Two parallel value axes with multiple items each | Blue-based coloring |
| `two-column-axis-explanation` | Concept contrast (e.g., low vs high autonomy) | Two concepts compared left/right | Font Awesome icons or images |
| `two-column-category-list` | Two category detail lists | Two categories with sections and list items | Center separator symbol (×,+,&), category colors |
| `two-column-icon-list` | Two-column icon bullets | Left/right columns with icon + title + short text | Circular icon background |
| `dual-perspective-challenges` | Different viewpoint challenges | Two personas/viewpoints contrasted | Center category label, challenge cards |
| `dual-challenge-conclusion` | Challenges leading to conclusion | Left/right challenge lists with bottom conclusion | Arrow pointing to conclusion |
| `dual-approach-comparison-with-results` | Two approach analysis | Approach A vs B comparison, detailed results | Summary effect display |
| `strategy-comparison-circles` | Environment strategy comparison | Two strategies/approaches contrasted | Large circular numbers (A/B) |

### 6. Process / Flow / Timeline (`06_process_flow`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `three-step-process` | 3-stage process | Horizontal step flow with descriptions and bullets | Arrow progression |
| `step-list-with-ai` | Multi-step table | Header row + 5 STEP rows, flexible 4-column layout | Table format |
| `three-column-deliverables` | Phase deliverables | 3-column grid, detailed deliverable lists per step | Green-based coloring |
| `tiered-process-flow` | Complex workflow | Main process (step format) + secondary process tiers | Dark blue secondary, arrow relationships |
| `core-to-items-flow` | Concept to initiatives | Central core element expanding to item boxes | Circular core → arrow → item boxes |
| `process-flow-dual-phase` | Two-phase with icons | Each phase has image and step list | Blue/green phase colors, numbered steps |
| `icon-label-pipeline` | Pipeline flow with icons | Input → aggregate → process → output 4-stage | 11-grid layout, large icons |
| `two-row-architecture-flow` | Two-row architecture | Two processes in row format with badges and icon flows | Step arrows, description text |
| `business-model-flow-one-to-one` | 1-to-1 business model | Company → product → customer simple flow | Center arrows, Font Awesome icons |
| `business-model-flow-one-to-many` | 1-to-many SaaS model | Company → service → multiple customers | Multiple customers vertical |
| `business-model-flow-multi-stakeholder` | Multi-stakeholder flow | Company → partner → end user | 3-party service/money flows |
| `step-timeline` | Usage flow, onboarding steps | 2-5 steps horizontal with price/duration | Circular numbers with line connections |
| `cycle-formula` | Cycle diagram + formula | 4-phase cycle + formula (result = A × B) | 4 boxes with arrows, colored formula |
| `three-node-cycle-flow` | 3-node cycle | 3 nodes in triangle with edge labels | Circular nodes, center cycle icon |

### 7. Matrix / Framework / Structure (`07_framework_matrix`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `four-quadrant-service-scope` | 4-quadrant positioning | Title/lead, axis labels, quadrant labels/subcategories/descriptions | Blue/green emphasis words |
| `four-quadrant-summary` | 2-axis 4-quadrant summary | Title, description, axis labels, 4 quadrant boxes | Axis-attached 2x2 grid |
| `axis-matrix-plans` | Pricing plan positioning | Two axes with plans in grid, 10×9 fine mesh | Logo, price extras support |
| `four-by-four-matrix` | Training/analysis framework | 4x4 grid matrix with categories and examples | Alternating colors (gray/white) |
| `level-function-matrix` | Level × function matrix | 3 levels left, 3 functions (with icons) top, 3x3 cells | Icon headers, shade for levels |
| `layered-stack-explainer` | Tech stack layers | Left layer boxes, right descriptions, ~5 layers | Top highlight box + horizontal lines |
| `three-column-framework` | Industry framework | 3 main categories with sub-categories, source display | Color-coded (purple/blue/green) |
| `three-column-level-cards` | 3-column multi-level cards | Each column has icon header + multiple level cards | Color-coded levels, border accents |
| `six-modules-grid` | Curriculum/service modules | Numbered modules (1-6) with icon, title, description, example | 2x3 grid layout |
| `four-column-analysis` | Technical/research analysis | 4-column general grid with header/content/icon | Circular icon headers, gray background |
| `three-phase-two-category-matrix` | Challenge analysis | 3-phase arrow boxes + 2-category matrix | Bottom message area |
| `detailed-analysis-two-column` | Analysis result details | Important findings, 2-column comparison | Green/blue color coding |

### 8. Data / KPI / Tables (`08_data_kpi`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `category-table` | Multi-category comparison | 2-level header (category + subcategory), bullet lists | Compact text-2xs for dense tables |
| `multi-category-comparison-table` | Product/service comparison | 2 categories with multiple items compared | Cell merging, compact row setting |
| `three-stat-columns-value-list-value` | Value + list + value 3-column | Inquiries, industries, budget, etc. | Bottom highlight message |
| `three-stat-columns-icon-cards` | Icon KPI cards | Customer count, revenue, shipments | 3 cards with icon, number, trend |
| `three-stat-columns-formula` | Formula-style statistics | Market cap = PSR × Revenue | Formula format, sub info, bottom message |
| `chart-message-bar-chart` | Bar chart + message | Vertical bar chart with key message | Chart + message box layout |
| `pricing-combo` | Pricing plan explanation | Two plans combined for total, basic + option = total | Badges, feature lists, price notes |

### 9. Lists / Cards / Highlights (`09_cards_lists`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `three-image-text-cards` | 3 features/services parallel | 3 images with short descriptions | Hover effect cards (blue accent) |
| `three-icon-text-cards` | 3 steps/points with icons | 3 Font Awesome icons with descriptions | Circular icon background |
| `row-checklist` | Checklist items | Numbered row-format checklist with checkboxes | Simple row layout |
| `text-highlight-word-cloud` | Keyword emphasis | Multiple keywords in word-cloud style | Varied size/color text |
| `background-quote` | Statement/quote emphasis | Quote with speaker/source attribution | Blue background box with border |

### 10. Quiz / Entertainment (`10_quiz_variety`)

| Template | Use Case | Description | Design |
|----------|----------|-------------|--------|
| `quiz-question` | Training/seminar quiz | Title, description, 4 vertical choices | A/B/C/D labeled choice cards |
| `quiz-answer` | Quiz answer reveal | Correct choice highlighted green, wrong grayed | Check/X icons, optional explanation |
| `quiz-single-question` | Single large question | Question displayed large center, label and hint options | Simple, high visibility |
| `quiz-single-answer` | Single answer reveal | Answer displayed large center (green) | Label and explanation options |
| `flip-comedy` | Flip-style comedy | Image with red text caption at bottom | Full image, red text on black box |
| `news-commentary` | News commentary style | Single phrase display, optional topic badge | White background, bold red text |
| `pros-cons-topic` | Debate topic intro | Topic displayed large center | Center topic display |
| `pros-cons-split` | Pro/con debate | Left/right split for pro/con, prosActive/consActive toggle | Left/right split |
| `pros-cons-conclusion` | Debate conclusion | Conclusion after pros/cons discussion | Color option (green/gray/blue) |

---

## Usage

### JSON → Markdown Generation

Create a JSON file with template types and data, then run md_build.js.

```bash
node generator/md_build.js <input.json> [output.md]
```

```json
{
  "meta": {
    "theme": "deskrex",
    "header": "Presentation Title",
    "footer": "@your-handle"
  },
  "slides": [
    { "type": "title-cover", "data": { "mainTitle": "Title", "subtitle": "Subtitle" } },
    { "type": "section-major", "data": { "number": "01", "title": "Section Name" } }
  ]
}
```

## Design Principles

When creating new slides, follow these design principles:

- **Color Palette**: Blue (attention/topic), Green (success/positive), Gray (neutral)
- **Layout**: Grid system, appropriate margins
- **Typography**: Consistent sizing with Tailwind CSS classes
- **Accessibility**: Appropriate contrast, readable font sizes

---

## Standard Settings

Each component includes these standard settings:

```yaml
marp: true
theme: deskrex
size: 16:9
paginate: true
header: "Header Text"
footer: "@your-handle"
```

## Image Placeholder Workflow

When actual image paths aren't available yet, use the `nano-banana` skill for AI image generation. See `.claude/skills/nano-banana/SKILL.md` for details.

1. **Placeholder**: Write "[Generate] + image description" in `alt` attribute
   ```html
   <img src="" alt="[Generate] AI agents processing multiple tasks in parallel, conceptual diagram">
   ```

2. **Generate Image**: Use `.claude/skills/nano-banana/SKILL.md` (Gemini API)

3. **Update Path**: Replace `src` with generated image path
   ```html
   <img src="assets/ai-agent-parallel.png" alt="AI agent parallel processing">
   ```

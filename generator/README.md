# Marp Slide Generator

A tool that generates Marp Markdown from JSON definitions.

## Directory Structure

```
generator/
├── md_build.js       # JSON → Markdown conversion script
├── pdf_build.sh      # Markdown → PDF conversion script
├── pptx_build.sh     # Markdown → PPTX conversion script
├── templates/        # Handlebars templates (.hbs) - organized in category subdirectories
└── examples/         # Samples
    ├── sample-slides.json
    └── output/
```

## Setup

```bash
cd generator
npm install
```

## Usage

### JSON → Markdown Conversion

```bash
# Basic (output without timestamp)
node md_build.js <input.json>
# → Generates input.marp.md

# Output with timestamp
node md_build.js <input.json> --timestamp
# → Generates input_20251215_120000.md

# Specify output path
node md_build.js slides.json output/presentation.md
```

### Split JSON Management and Merging

Large presentations can be split into sections for management.

**File naming convention**: `part_XX_section-name.json` (XX is a number)

```
projects/my-presentation/
├── part_00_intro.json           # Merge target
├── part_01_about.json           # Merge target
├── part_02_main.json            # Merge target
├── part_03_closing.json         # Merge target
└── slides.json                  # ← Merge output destination
```

**Merge commands**:
```bash
# Merge part_XX_*.json and generate Markdown
node merge-json.js <project-dir> --build

# Specify output filename
node merge-json.js <project-dir> --output <name> --build
```

### Markdown → PDF/PPTX Conversion

```bash
# PDF conversion (with image compression, default)
./pdf_build.sh <input.md or folder>

# PDF conversion (no image compression)
./pdf_build.sh <input.md> --no-compress

# PPTX conversion (editable)
./pptx_build.sh <input.md or folder>
```

### PDF Compression Features

`pdf_build.sh` includes automatic image compression:

| Process | Description |
|---------|-------------|
| PNG/JPG | Convert to JPEG at 30% quality (size maintained) |
| SVG | Keep as-is (quality preserved) |
| Ghostscript | Auto-compress PDF if over 20MB |

**Example**: 100MB → 10MB (about 90% reduction)

**Options**:
- `--no-compress`: Skip image compression (keep original quality)

**Note**: If Ghostscript is not installed, additional compression is skipped. Install with `brew install ghostscript`.

## JSON Structure

```json
{
  "meta": {
    "theme": "deskrex",
    "size": "16:9",
    "paginate": true,
    "header": "Presentation Title",
    "footer": "@your-handle"
  },
  "slides": [
    {
      "type": "template-name",
      "data": { /* template-specific data */ }
    }
  ]
}
```

## Available Templates

See **[templates/_README.md](templates/_README.md)** for detailed template list and documentation.

## Adding New Templates

1. Create a `.hbs` file in `templates/<category>/`
2. Write the template using Handlebars syntax
3. Specify the filename (without extension) in JSON `type`

### Template Creation Tips

- `{{variable}}` - embed value
- `{{{variable}}}` - embed HTML without escaping
- `{{#if variable}}...{{/if}}` - conditional
- `{{#each array}}...{{/each}}` - loop
- `{{@index}}` - loop index
- `{{@first}}`, `{{@last}}` - first/last item check
- `{{add @index 1}}` - number addition (for step numbers, etc.)

### CSS Styling Limitations (Important)

Marp ignores inline `style=""` attributes. Only CSS classes in `theme/deskrex.css` work.

**Good examples:**
```html
<div class="w-3/5">...</div>
<div class="grid grid-cols-[60%_40%]">...</div>
```

**Bad examples:**
```html
<div style="width: 60%;">...</div>  <!-- Does not work! -->
```

If you need new styles, add classes to `theme/deskrex.css`.

### Line Break Notes

Marp interprets empty lines as Markdown paragraph breaks. Avoid line breaks after `{{#each}}` or `{{#if}}` in templates.

**Good example:**
```handlebars
<div>{{#each items}}
  <p>{{this}}</p>{{/each}}
</div>
```

**Bad example:**
```handlebars
<div>
  {{#each items}}
  <p>{{this}}</p>
  {{/each}}
</div>
```

# Projects Directory

Store your presentation projects here. Each project should have its own folder.

## Recommended Structure

```
projects/
├── project-name/
│   ├── slides.json          # Main slide definition
│   ├── part_01_intro.json   # Split JSON (optional)
│   ├── part_02_main.json
│   └── assets/              # Project-specific assets
└── sample/
    └── slides.json          # Sample presentation
```

## Quick Start

1. Copy the `sample/` folder to create a new project
2. Edit the JSON files to define your slides
3. Run `node generator/md_build.js projects/your-project/slides.json` to generate Markdown
4. Run `./generator/pdf_build.sh projects/your-project/slides.marp.md` to create PDF

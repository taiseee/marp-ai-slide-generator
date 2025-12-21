#!/bin/bash
# Marp PPTX変換スクリプト（編集可能）
# 使い方:
#   ./scripts/pptx_build.sh <mdファイルまたはフォルダのパス>
#
# 例:
#   ./scripts/pptx_build.sh projects/双日/20251118_福岡セミナー/slides.md
#   ./scripts/pptx_build.sh projects/双日/20251118_福岡セミナー/

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
MARP_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
THEME="$MARP_ROOT/theme/deskrex.css"

if [ -z "$1" ]; then
  echo "使い方: $0 <mdファイルまたはフォルダのパス>"
  echo ""
  echo "例:"
  echo "  $0 projects/双日/20251118_福岡セミナー/slides.md"
  echo "  $0 projects/双日/20251118_福岡セミナー/"
  exit 1
fi

INPUT="$1"

# 相対パスの場合、MARP_ROOTからの相対パスとして解決
if [[ ! "$INPUT" = /* ]]; then
  INPUT="$MARP_ROOT/$INPUT"
fi

convert_file() {
  local md="$1"
  local pptx="${md%.md}.pptx"
  echo "Converting: $md"
  npx @marp-team/marp-cli@latest "$md" --theme "$THEME" --pptx-editable --allow-local-files -o "$pptx"
}

if [ -d "$INPUT" ]; then
  # フォルダの場合、全mdファイルを変換
  for md in "$INPUT"/*.md; do
    [ -f "$md" ] || continue
    convert_file "$md"
  done
elif [ -f "$INPUT" ]; then
  # ファイルの場合
  convert_file "$INPUT"
else
  echo "エラー: '$INPUT' が見つかりません"
  exit 1
fi

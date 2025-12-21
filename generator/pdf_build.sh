#!/bin/bash
# Marp PDF変換スクリプト（画像圧縮機能付き）
# 使い方:
#   ./scripts/pdf_build.sh <mdファイルまたはフォルダのパス> [--no-compress]
#
# オプション:
#   --no-compress  画像圧縮をスキップ
#
# 例:
#   ./scripts/pdf_build.sh projects/双日/20251118_福岡セミナー/slides.md
#   ./scripts/pdf_build.sh projects/双日/20251118_福岡セミナー/
#   ./scripts/pdf_build.sh slides.md --no-compress

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
MARP_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
THEME="$MARP_ROOT/theme/deskrex.css"

# 画像圧縮設定
COMPRESS_QUALITY=30  # JPEG品質（0-100）- 30で強めの圧縮
MAX_WIDTH=1280       # 最大幅（px）- スライド表示には1280で十分
MAX_HEIGHT=720       # 最大高さ（px）
COMPRESS_IMAGES=true

# オプション解析
for arg in "$@"; do
  case $arg in
    --no-compress)
      COMPRESS_IMAGES=false
      shift
      ;;
  esac
done

if [ -z "$1" ]; then
  echo "使い方: $0 <mdファイルまたはフォルダのパス> [--no-compress]"
  echo ""
  echo "オプション:"
  echo "  --no-compress  画像圧縮をスキップ"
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

# 画像を圧縮する関数
compress_image() {
  local src="$1"
  local dst="$2"
  local ext="${src##*.}"
  ext=$(echo "$ext" | tr '[:upper:]' '[:lower:]')

  # ディレクトリ作成
  mkdir -p "$(dirname "$dst")"

  case "$ext" in
    jpg|jpeg)
      # JPEGの場合：品質圧縮のみ（リサイズなし）
      sips -s format jpeg -s formatOptions $COMPRESS_QUALITY "$src" --out "$dst" >/dev/null 2>&1
      echo "$dst"
      ;;
    png)
      # PNGの場合：品質圧縮してJPEGに変換（リサイズなし）
      local dst_jpg="${dst%.png}.jpg"
      sips -s format jpeg -s formatOptions $COMPRESS_QUALITY "$src" --out "$dst_jpg" >/dev/null 2>&1
      echo "$dst_jpg"
      ;;
    gif|webp|avif)
      # GIF/WebP/AVIFはJPEGに変換（リサイズなし）
      local dst_jpg="${dst%.*}.jpg"
      sips -s format jpeg -s formatOptions $COMPRESS_QUALITY "$src" --out "$dst_jpg" >/dev/null 2>&1
      echo "$dst_jpg"
      ;;
    svg)
      # SVGはそのままコピー（sipsではSVGの完全なレンダリングができないため）
      cp "$src" "$dst"
      echo "$dst"
      ;;
    *)
      # その他はそのままコピー
      cp "$src" "$dst"
      echo "$dst"
      ;;
  esac
}

convert_file() {
  local md="$1"
  local pdf="${md%.md}.pdf"
  echo "Converting: $md"

  if [ "$COMPRESS_IMAGES" = true ]; then
    echo "🗜️  画像圧縮を実行中..."

    # 一時ディレクトリ作成
    local tmp_dir=$(mktemp -d)
    local tmp_md="$tmp_dir/$(basename "$md")"
    local tmp_images="$tmp_dir/images"
    mkdir -p "$tmp_images"

    # Markdownをコピー
    cp "$md" "$tmp_md"

    # 画像パスを抽出して圧縮（絶対パス対応）
    local image_count=0
    local processed_count=0

    # 一時ファイルに画像パスを保存
    local img_list="$tmp_dir/img_list.txt"

    # src="..."形式から画像パスを抽出（SVGも含む）
    grep -oE 'src="[^"]+"' "$md" | grep -iE '\.(jpg|jpeg|png|gif|webp|avif|svg)"$' | sed 's/src="//g' | sed 's/"$//g' | sort -u > "$img_list"

    # Markdown形式 ![alt](path) からも抽出して追加（SVGも含む）
    grep -oE '!\[[^]]*\]\([^)]+\)' "$md" | grep -iE '\.(jpg|jpeg|png|gif|webp|avif|svg)\)$' | sed 's/.*](//' | sed 's/)$//' | sort -u >> "$img_list"

    # 重複を除去
    sort -u "$img_list" -o "$img_list"

    # 画像を処理
    while IFS= read -r img_path || [ -n "$img_path" ]; do
      [ -z "$img_path" ] && continue

      image_count=$((image_count + 1))

      # ファイルが存在するか確認
      if [ -f "$img_path" ]; then
        # ユニークなファイル名を生成（パスのハッシュを使用）
        local hash=$(echo "$img_path" | md5 | cut -c1-8)
        local ext="${img_path##*.}"
        ext_lower=$(echo "$ext" | tr '[:upper:]' '[:lower:]')
        local basename_noext=$(basename "$img_path" ".$ext")
        local compressed_path="$tmp_images/${basename_noext}_${hash}.${ext_lower}"

        # 圧縮実行
        local result=$(compress_image "$img_path" "$compressed_path")

        if [ -n "$result" ] && [ -f "$result" ]; then
          # Markdown内のパスを置換（sedで行う）
          # 元のパスをエスケープ
          local escaped_src=$(printf '%s\n' "$img_path" | sed 's/[&/\]/\\&/g')
          local escaped_dst=$(printf '%s\n' "$result" | sed 's/[&/\]/\\&/g')
          sed -i '' "s|${escaped_src}|${escaped_dst}|g" "$tmp_md"
          processed_count=$((processed_count + 1))
        fi
      fi
    done < "$img_list"

    echo "   検出した画像: ${image_count}枚"
    echo "   圧縮した画像: ${processed_count}枚"

    # 圧縮版からPDF生成
    npx @marp-team/marp-cli@latest "$tmp_md" --theme "$THEME" --pdf --allow-local-files -o "$pdf"

    # 一時ディレクトリ削除
    rm -rf "$tmp_dir"
  else
    npx @marp-team/marp-cli@latest "$md" --theme "$THEME" --pdf --allow-local-files -o "$pdf"
  fi

  # Ghostscriptで追加圧縮（gsがインストールされている場合）
  if command -v gs &> /dev/null && [ -f "$pdf" ]; then
    local pdf_size=$(stat -f%z "$pdf" 2>/dev/null || stat -c%s "$pdf" 2>/dev/null)
    local pdf_size_mb=$((pdf_size / 1024 / 1024))

    if [ $pdf_size_mb -gt 20 ]; then
      echo "📦 Ghostscriptで追加圧縮中... (${pdf_size_mb}MB)"
      local pdf_compressed="${pdf%.pdf}_compressed.pdf"

      gs -sDEVICE=pdfwrite \
         -dCompatibilityLevel=1.4 \
         -dPDFSETTINGS=/ebook \
         -dNOPAUSE -dQUIET -dBATCH \
         -sOutputFile="$pdf_compressed" \
         "$pdf" 2>/dev/null

      if [ -f "$pdf_compressed" ]; then
        local compressed_size=$(stat -f%z "$pdf_compressed" 2>/dev/null || stat -c%s "$pdf_compressed" 2>/dev/null)
        local compressed_size_mb=$((compressed_size / 1024 / 1024))

        # 圧縮版の方が小さければ置き換え
        if [ $compressed_size -lt $pdf_size ]; then
          mv "$pdf_compressed" "$pdf"
          echo "   圧縮完了: ${pdf_size_mb}MB → ${compressed_size_mb}MB"
        else
          rm -f "$pdf_compressed"
          echo "   圧縮効果なし、元のファイルを維持"
        fi
      fi
    fi
  fi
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

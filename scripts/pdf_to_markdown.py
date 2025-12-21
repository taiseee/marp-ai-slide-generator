#!/usr/bin/env python3
"""
PDF to Markdown Converter using Google Cloud Vision API
Usage: python3 scripts/pdf_to_markdown.py <pdf_path>

Required: pip3 install pypdf pdf2image google-cloud-vision
"""

import sys
import os
import io
from concurrent.futures import ThreadPoolExecutor, as_completed
import time
import gc
import tempfile

# GCP認証（gcloudのデフォルト認証を使用）
os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = os.path.expanduser("~/.config/gcloud/application_default_credentials.json")

try:
    from pypdf import PdfReader
    from pdf2image import convert_from_bytes
    from google.cloud import vision
except ImportError as e:
    print(f"Missing module: {e}")
    print("Run: pip3 install pypdf pdf2image google-cloud-vision")
    sys.exit(1)


def is_text_extractable(pdf: PdfReader) -> tuple:
    """PDFからテキスト抽出が可能か判定"""
    try:
        text_list = []
        pages_to_check = min(2, len(pdf.pages))

        for i in range(pages_to_check):
            text = pdf.pages[i].extract_text()
            if text and len(text.strip()) > 50:
                # 制御文字チェック
                control_chars = sum(1 for c in text if ord(c) < 32 and c not in '\n\t\r')
                if control_chars == 0:
                    text_list.append(text)

        if text_list:
            # 残りも抽出
            for i in range(pages_to_check, len(pdf.pages)):
                text = pdf.pages[i].extract_text()
                if text:
                    text_list.append(text)
            return "\n".join(text_list), True

        return "", False
    except:
        return "", False


def ocr_page(args):
    """1ページ分のOCR"""
    image, index, total = args
    client = vision.ImageAnnotatorClient()

    img_byte_arr = io.BytesIO()
    image.save(img_byte_arr, format='PNG', optimize=True, quality=85)
    content = img_byte_arr.getvalue()
    img_byte_arr.close()

    vision_image = vision.Image(content=content)
    response = client.text_detection(image=vision_image)

    if response.error.message:
        raise Exception(f"Page {index + 1}: {response.error.message}")

    text = response.full_text_annotation.text if response.full_text_annotation else ""
    print(f"  Page {index + 1}/{total}: {len(text)} chars")
    return index, text.strip()


def ocr_pdf(content: bytes) -> str:
    """PDFをOCR"""
    print("  Converting PDF to images...")

    with tempfile.TemporaryDirectory() as temp_dir:
        images = convert_from_bytes(
            content,
            dpi=150,
            thread_count=1,
            fmt='jpeg',
            output_folder=temp_dir,
        )

        total = len(images)
        print(f"  {total} pages")
        print("  Running OCR...")

        results = [""] * total
        args_list = [(img, i, total) for i, img in enumerate(images)]

        with ThreadPoolExecutor(max_workers=5) as executor:
            futures = {executor.submit(ocr_page, args): args[1] for args in args_list}
            for future in as_completed(futures):
                try:
                    idx, text = future.result()
                    results[idx] = text
                except Exception as e:
                    print(f"  Error: {e}")

        for img in images:
            img.close()
        gc.collect()

        return "\n\n---\n\n".join(filter(None, results))


def convert_pdf(pdf_path: str) -> str:
    """PDFをMarkdownに変換"""
    with open(pdf_path, "rb") as f:
        content = f.read()

    pdf = PdfReader(io.BytesIO(content))

    # まず通常のテキスト抽出を試みる
    text, ok = is_text_extractable(pdf)
    if ok:
        print("  Text extraction succeeded")
        return text

    # OCRにフォールバック
    print("  Text extraction failed, using OCR...")
    return ocr_pdf(content)


def main():
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/pdf_to_markdown.py <pdf_path>")
        sys.exit(1)

    pdf_path = sys.argv[1]
    if not os.path.exists(pdf_path):
        print(f"File not found: {pdf_path}")
        sys.exit(1)

    print(f"Converting: {os.path.basename(pdf_path)}")

    text = convert_pdf(pdf_path)

    output_path = pdf_path.replace(".pdf", ".md")
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(text)

    print(f"Done! {len(text)} chars -> {os.path.basename(output_path)}")


if __name__ == "__main__":
    main()

import docx
import sys

try:
    doc = docx.Document("TƏDQİQAT METODLARI (1).docx")
    print(f"Total paragraphs: {len(doc.paragraphs)}")
    for i, para in enumerate(doc.paragraphs[:20]):
        text = para.text.strip()
        if text:
            print(f"[{i}] {text}")
except Exception as e:
    print(f"Error reading docx: {e}")

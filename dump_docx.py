import docx
import sys

try:
    doc = docx.Document("TƏDQİQAT METODLARI (1).docx")
    with open("content.txt", "w", encoding="utf-8") as f:
        for i, para in enumerate(doc.paragraphs):
            text = para.text.strip()
            if text:
                f.write(f"[{i}] {text}\n")
    print("Content dumped to content.txt")
except Exception as e:
    print(f"Error reading docx: {e}")

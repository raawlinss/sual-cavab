import docx
import json
import re

def parse_docx(filename):
    try:
        doc = docx.Document(filename)
    except Exception as e:
        print(f"Error opening file: {e}")
        return []

    questions = []
    lines = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
    
    i = 0
    while i < len(lines) - 1:
        line = lines[i]
        next_line = lines[i+1]
        
        # Heuristic: Questions often end with ?, :, or ... OR start with a number like [1]
        # The provided text dump shows lines starting with [Number]
        
        # Check if current line looks like a question
        # It seems the docx has lines like: 
        # [0] Question text?
        # [1] Answer text
        
        # Let's try to capture the pattern from the dump check earlier.
        # It seems the text in the docx might NOT have the [0] prefix, that was added by my dump script?
        # Wait, the dump script `dump_docx.py` added the `[{i}]` prefix. The original docx paragraphs are just text.
        
        # Re-evaluating based on `inspect_docx.py` output:
        # 1: [0] Ədədi ortası ən böyük olan sıra hansıdır?
        # 2: [1] 34 .60.75.55
        
        # So it seems valid pairs are just alternating lines in many cases.
        # However, sometimes a question might be multiple lines or an answer might be absent.
        
        # let's assume if a line ends with `?` or `...` or `:` it is a question.
        # If the NEXT line also looks like a question, then we skip the current one (missing answer).
        
        is_question = line.endswith('?') or line.endswith(':') or line.endswith('...') or 'hansıdır' in line.lower() or 'nədir' in line.lower()
        
        # Look ahead to see if next line is also a question
        next_is_question = next_line.endswith('?') or next_line.endswith(':') or next_line.endswith('...') or 'hansıdır' in next_line.lower() or 'nədir' in next_line.lower()

        if is_question:
            if not next_is_question:
                questions.append({
                    "question": line,
                    "answer": next_line
                })
                i += 2 # Skip both
            else:
                # Question followed by another question -> Missing answer
                print(f"Skipping potential question without answer: {line}")
                i += 1
        else:
            # Current line doesn't look like a question. 
            # It might be a question that doesn't end in punctuation, or just garbage.
            # Let's be deeper: strict alternation might be safer if the document is well structured.
            # But the user said "random variantlar", implies typical multiple choice structure BUT the doc seems to be Q&A list.
            # "Sayı qədər test düzəlt ABCD variantlar olsun daha sonra yoxlayacaksan. Düzgün variant random yerləşdirilsin. Variantlar çətin olsun ama düzgün cavabı bir başa mətndən götür."
            # This implies I generate the variants myself from the pool of answers.
            
            # Let's try a strict pairing first, but filter for "short answers" maybe?
            # Actually, let's just assume if it's not a question, it might be the start of a question block or garbage.
            i += 1

    return questions

if __name__ == "__main__":
    qs = parse_docx("TƏDQİQAT METODLARI (1).docx")
    print(f"Found {len(qs)} questions.")
    
    # Save to JSON
    with open("questions.json", "w", encoding="utf-8") as f:
        json.dump(qs, f, ensure_ascii=False, indent=2)

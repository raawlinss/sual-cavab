import json

# Load existing questions
with open('questions.json', 'r', encoding='utf-8') as f:
    questions = json.load(f)

# Category keywords for classification
category_rules = {
    "Təsviri Statistika": [
        "median", "moda", "ədədi orta", "ortası", "statistika", "variasiya", "dispersiya"
    ],
    "Tədqiqat Etikası": [
        "etika", "etik", "helsinki", "nurenberg", "osi", "osir", "mənəvi prinsip", 
        "həmmüəlliflik", "dürüstlük", "robert kinq merton", "benjamin barber"
    ],
    "Tədqiqat Dizaynı və Metodologiya": [
        "tədqiqat metod", "tədqiqat prosesi", "hipotez", "deduksiya", "induksiya",
        "pozitivist", "post-pozitivist", "eksperimental", "keşfedici", "elm tarix",
        "elmin mahiyyət", "tədqiqat strategiya", "tədqiqat təklif", "tədqiqat mövzu"
    ],
    "Məlumat Toplama": [
        "müşahidə", "müsahibə", "məlumat mənbə", "məlumat toplama", "fokus qrup",
        "xarici məlumat", "daxili məlumat", "ilkin məlumat", "mövcud məlumat"
    ],
    "Nümunə Seçimi": [
        "nümunə kütlə", "əsas kütlə", "nümunə seçim", "kvota", "sistematik nümunə",
        "reprezentativ", "nümunə ölçü"
    ],
    "Məlumat Analizi və Ölçmə": [
        "kodlama", "kodlaşdırma", "məlumat analiz", "ölçmə", "şkala", "nominal",
        "ordinal", "kateqoriya", "etibarlılıq", "xəta", "təsadüfi xəta"
    ],
    "Akademik Yazı": [
        "akademik yazı", "hesabat", "yazılma", "yazı növ", "xülasə", "beyin fırtına",
        "orfoqrafiya", "qrammatika", "şəxsi məzmun", "metod bölmə"
    ],
    "SPSS və İrəli Statistika": [
        "spss", "faktor analiz", "reqressiya", "korrelyasiya", "kmo", "rotasiya",
        "cronbach", "varimax", "oblique", "β", "r²", "anova", "vif", "scatter",
        "eigenvalue", "communality", "barlett", "durbin-watson", "multikollinear"
    ]
}

def categorize_question(question_text):
    """Categorize a question based on keyword matching"""
    q_lower = question_text.lower()
    
    # Check each category
    scores = {}
    for category, keywords in category_rules.items():
        score = sum(1 for keyword in keywords if keyword in q_lower)
        if score > 0:
            scores[category] = score
    
    # Return category with highest score, or default
    if scores:
        return max(scores.items(), key=lambda x: x[1])[0]
    return "Tədqiqat Dizaynı və Metodologiya"  # Default category

# Categorize all questions
for q in questions:
    q['category'] = categorize_question(q['question'])

# Save categorized questions
with open('questions_categorized.json', 'w', encoding='utf-8') as f:
    json.dump(questions, f, ensure_ascii=False, indent=2)

# Print statistics
from collections import Counter
category_counts = Counter(q['category'] for q in questions)
print("\nKateqoriya Statistikası:")
print("=" * 50)
for cat, count in sorted(category_counts.items(), key=lambda x: -x[1]):
    print(f"{cat}: {count} sual")
print("=" * 50)
print(f"Toplam: {len(questions)} sual")

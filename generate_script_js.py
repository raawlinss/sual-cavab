import json

# Read categorized questions
with open('questions_categorized.json', 'r', encoding='utf-8') as f:
    questions = json.load(f)

# Create the JavaScript file template
js_content = f"""document.addEventListener('DOMContentLoaded', () => {{
    // Category configuration
    const categories = [
        {{name: "Hamısı", icon: "📚", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"}},
        {{name: "Təsviri Statistika", icon: "📊", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"}},
        {{name: "Tədqiqat Etikası", icon: "⚖️", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"}},
        {{name: "Tədqiqat Dizaynı və Metodologiya", icon: "🔬", gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"}},
        {{name: "Məlumat Toplama", icon: "📋", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"}},
        {{name: "Nümunə Seçimi", icon: "👥", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)"}},
        {{name: "Məlumat Analizi və Ölçmə", icon: "📊", gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)"}},
        {{name: "Akademik Yazı", icon: "✍️", gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"}},
        {{name: "SPSS və İrəli Statistika", icon: "📈", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)"}}
    ];

    // Embedded categorized questions data
    const questionsData = {json.dumps(questions, ensure_ascii=False, indent=4)};

    let selectedCategory = null;
    let currentQuestionIndex = 0;
    let score = 0;
    let shuffledQuestions = [];

    // DOM Elements
    const categoryScreen = document.getElementById('category-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const categoryGrid = document.getElementById('category-grid');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextBtn = document.getElementById('next-btn');
    const backBtn = document.getElementById('back-btn');
    const questionCountSpan = document.getElementById('question-count');
    const scoreSpan = document.getElementById('score');
    const notebookArea = document.getElementById('notebook-area');
    const notesList = document.getElementById('notes-list');

    // Initialize app
    showCategorySelection();

    function showCategorySelection() {{
        categoryScreen.classList.remove('hidden');
        quizScreen.classList.add('hidden');
        categoryGrid.innerHTML = '';

        // Count questions per category
        const categoryCounts = {{}};
        questionsData.forEach(q => {{
            categoryCounts[q.category] = (categoryCounts[q.category] || 0) + 1;
        }});

        categories.forEach(cat => {{
            const count = cat.name === "Hamısı" ? questionsData.length : (categoryCounts[cat.name] || 0);
            
            const card = document.createElement('div');
            card.className = 'category-card';
            card.style.background = cat.gradient;
            card.innerHTML = `
                <div class="category-icon">${{cat.icon}}</div>
                <div class="category-name">${{cat.name}}</div>
                <div class="category-count">${{count}} sual</div>
            `;
            card.addEventListener('click', () => selectCategory(cat.name));
            categoryGrid.appendChild(card);
        }});
    }}

    function selectCategory(catName) {{
        selectedCategory = catName;
        startQuiz();
    }}

    function startQuiz() {{
        // Filter questions by category
        let filteredQuestions = selectedCategory === "Hamısı" 
            ? questionsData 
            : questionsData.filter(q => q.category === selectedCategory);
        
        // Shuffle questions
        shuffledQuestions = filteredQuestions.sort(() => Math.random() - 0.5);
        currentQuestionIndex = 0;
        score = 0;

        // Reset notebook
        notesList.innerHTML = '';
        notebookArea.classList.add('hidden');

        // Show quiz screen
        categoryScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');

        updateStats();
        showQuestion();
    }}

    function showQuestion() {{
        resetState();
        const currentQuestion = shuffledQuestions[currentQuestionIndex];
        
        questionText.textContent = currentQuestion.question;

        // Create options array: Correct answer + 3 Distractors
        let options = [currentQuestion.answer];
        
        // Get 3 random distractors from questions in same or related categories
        const distractors = new Set();
        const potentialDistractors = questionsData.filter(q => q.answer !== currentQuestion.answer);
        
        while (distractors.size < 3 && potentialDistractors.length > 0) {{
            const randomQ = potentialDistractors[Math.floor(Math.random() * potentialDistractors.length)];
            if (!distractors.has(randomQ.answer)) {{
                distractors.add(randomQ.answer);
            }}
        }}
        options = options.concat(Array.from(distractors));
        
        // Shuffle options
        options.sort(() => Math.random() - 0.5);

        options.forEach(option => {{
            const button = document.createElement('button');
            button.innerText = option;
            button.classList.add('option-btn');
            button.addEventListener('click', () => selectAnswer(button, currentQuestion));
            optionsContainer.appendChild(button);
        }});

        updateStats();
    }}

    function resetState() {{
        nextBtn.classList.add('hidden');
        while (optionsContainer.firstChild) {{
            optionsContainer.removeChild(optionsContainer.firstChild);
        }}
    }}

    function selectAnswer(selectedButton, questionObj) {{
        const buttons = document.querySelectorAll('.option-btn');
        const correctAnswer = questionObj.answer;
        
        // Disable all buttons to prevent multiple clicks
        buttons.forEach(btn => btn.disabled = true);

        if (selectedButton.innerText === correctAnswer) {{
            selectedButton.classList.add('correct');
            score++;
        }} else {{
            selectedButton.classList.add('incorrect');
            // Find and highlight the correct answer
            buttons.forEach(btn => {{
                if (btn.innerText === correctAnswer) {{
                    btn.classList.add('correct');
                }}
            }});

            // Add to notebook
            addNote(questionObj);
        }}

        updateStats();
        nextBtn.classList.remove('hidden');
    }}

    function addNote(questionObj) {{
        notebookArea.classList.remove('hidden');
        
        const noteItem = document.createElement('div');
        noteItem.classList.add('note-item');
        
        noteItem.innerHTML = `
            <div class="note-question">${{questionObj.question}}</div>
            <div class="note-answer">Doğru cavab: ${{questionObj.answer}}</div>
        `;
        
        // Add to top of list
        notesList.insertBefore(noteItem, notesList.firstChild);
    }}

    function updateStats() {{
        questionCountSpan.textContent = `Sual: ${{currentQuestionIndex + 1}}/${{shuffledQuestions.length}}`;
        scoreSpan.textContent = `Düzgün: ${{score}}`;
    }}

    // Event Listeners
    backBtn.addEventListener('click', () => {{
        showCategorySelection();
    }});

    nextBtn.addEventListener('click', () => {{
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) {{
            showQuestion();
        }} else {{
            // Quiz finished
            questionText.textContent = `Test bitdi! Nəticəniz: ${{score}} / ${{shuffledQuestions.length}}`;
            optionsContainer.innerHTML = '<button class="option-btn" style="background: var(--success-color);" onclick="location.reload()">Yenidən Başla</button>';
            nextBtn.classList.add('hidden');
        }}
    }});
}});
"""

# Write to file
with open('script.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print("✅ script.js successfully created with categorized questions!")
print(f"   Total questions: {len(questions)}")

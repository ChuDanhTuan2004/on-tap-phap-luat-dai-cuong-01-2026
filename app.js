document.addEventListener('DOMContentLoaded', () => {
    // State management
    let currentIndex = 0;
    let score = 0;
    let wrongCount = 0;
    let answered = false;
    let wrongAnswers = [];

    // DOM Elements
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');

    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const feedback = document.getElementById('feedback');
    const questionNumberLabel = document.getElementById('question-number');
    const scoreDisplay = document.getElementById('score-display');
    const progressFill = document.getElementById('progress-fill');

    const finalScore = document.getElementById('final-score');
    const totalWrongLabel = document.getElementById('wrong-count');
    const accuracyLabel = document.getElementById('accuracy');
    const wrongAnswersList = document.getElementById('wrong-answers-list');

    // Initialize
    function initQuiz() {
        currentIndex = 0;
        score = 0;
        wrongCount = 0;
        wrongAnswers = [];
        answered = false;

        showScreen(startScreen);
    }

    function showScreen(screen) {
        [startScreen, quizScreen, resultScreen].forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }

    function startQuiz() {
        showScreen(quizScreen);
        renderQuestion();
    }

    function parseQuestion(data) {
        const fullText = data.term;
        const lines = fullText.split('\n');

        // Find where options start (A. B. C. D.)
        const optionIndices = [];
        lines.forEach((line, idx) => {
            if (/^[A-D]\./.test(line.trim())) {
                optionIndices.push(idx);
            }
        });

        let question = "";
        let options = [];

        if (optionIndices.length > 0) {
            question = lines.slice(0, optionIndices[0]).join('\n');
            options = lines.slice(optionIndices[0]);
        } else {
            // Fallback if formatting is weird
            question = fullText;
        }

        return {
            question,
            options,
            correctAnswer: data.definition.trim()
        };
    }

    function renderQuestion() {
        const item = quizData[currentIndex];
        const parsed = parseQuestion(item);

        answered = false;
        nextBtn.classList.add('hidden');
        feedback.textContent = "";
        feedback.className = "feedback-message";

        questionNumberLabel.textContent = `Câu ${currentIndex + 1}/${quizData.length}`;
        updateProgress();

        questionText.textContent = parsed.question;
        optionsContainer.innerHTML = "";

        parsed.options.forEach(optStr => {
            const letter = optStr.trim().charAt(0); // A, B, C, or D
            const btn = document.createElement('div');
            btn.className = 'option';
            btn.textContent = optStr;
            btn.dataset.letter = letter;

            btn.addEventListener('click', () => handleSelect(btn, letter, parsed));
            optionsContainer.appendChild(btn);
        });
    }

    function handleSelect(btn, selectedLetter, parsed) {
        if (answered) return;
        answered = true;

        const isCorrect = selectedLetter === parsed.correctAnswer;

        // Disable all options
        const allOptions = optionsContainer.querySelectorAll('.option');
        allOptions.forEach(opt => opt.classList.add('disabled'));

        if (isCorrect) {
            score++;
            btn.classList.add('correct');
            feedback.textContent = "Chính xác! Cố gắng phát huy.";
            feedback.classList.add('txt-success');
        } else {
            wrongCount++;
            btn.classList.add('incorrect');
            feedback.textContent = `Sai rồi. Đáp án đúng là ${parsed.correctAnswer}.`;
            feedback.classList.add('txt-error');

            // Highlight the correct one
            allOptions.forEach(opt => {
                if (opt.dataset.letter === parsed.correctAnswer) {
                    opt.classList.add('correct');
                }
            });

            // Save to wrong answers list
            wrongAnswers.push({
                index: currentIndex + 1,
                question: parsed.question,
                correct: parsed.correctAnswer,
                options: parsed.options
            });
        }

        updateScoreDisplay();
        nextBtn.classList.remove('hidden');
    }

    function nextQuestion() {
        currentIndex++;
        if (currentIndex < quizData.length) {
            renderQuestion();
        } else {
            showResults();
        }
    }

    function updateProgress() {
        const progress = (currentIndex / quizData.length) * 100;
        progressFill.style.width = `${progress}%`;
    }

    function updateScoreDisplay() {
        scoreDisplay.textContent = `Đúng: ${score} | Sai: ${wrongCount}`;
    }

    function showResults() {
        showScreen(resultScreen);
        finalScore.textContent = score;
        totalWrongLabel.textContent = wrongCount;
        const accuracy = Math.round((score / quizData.length) * 100);
        accuracyLabel.textContent = `${accuracy}%`;

        // Render wrong answers list
        wrongAnswersList.innerHTML = "";
        if (wrongAnswers.length === 0) {
            wrongAnswersList.innerHTML = "<p style='color: #10b981; text-align: center; padding: 20px;'>Chúc mừng! Bạn không sai câu nào.</p>";
        } else {
            wrongAnswers.map(item => {
                const div = document.createElement('div');
                div.className = 'wrong-item';
                div.innerHTML = `
                    <div class="wrong-q">Câu ${item.index}: ${item.question}</div>
                    <div class="wrong-a">Đáp án đúng: ${item.correct}</div>
                `;
                wrongAnswersList.appendChild(div);
            });
        }
    }

    // Event Listeners
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', initQuiz);

    // Run init
    initQuiz();
});

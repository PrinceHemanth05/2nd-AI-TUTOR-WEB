/* ============================================
   APTI AI Tutor - Quiz Engine JavaScript
   Interactive Quiz with Scoring & Explanations
   ============================================ */

const quizQuestions = [
    {
        question: "A train travels 360 km in 4 hours. What is its speed in m/s?",
        options: ["25 m/s", "90 m/s", "15 m/s", "10 m/s"],
        correct: 0,
        explanation: "Speed = 360/4 = 90 km/h. Convert to m/s: 90 × (5/18) = 25 m/s"
    },
    {
        question: "If a car's speed increases from 40 km/h to 60 km/h, what is the percentage increase?",
        options: ["20%", "50%", "40%", "60%"],
        correct: 1,
        explanation: "Percentage increase = [(60-40)/40] × 100 = (20/40) × 100 = 50%"
    },
    {
        question: "Two trains of equal length run on parallel tracks at 60 km/h and 40 km/h. The faster train passes the slower one in 36 seconds. Length of each train?",
        options: ["100 m", "150 m", "200 m", "250 m"],
        correct: 0,
        explanation: "Relative speed = 20 km/h = 50/9 m/s. 2L = (50/9)×36 = 200. L = 100 m"
    },
    {
        question: "A person walks at 5 km/h and is 10 min late. At 6 km/h, 10 min early. Distance?",
        options: ["5 km", "10 km", "15 km", "8 km"],
        correct: 1,
        explanation: "d/5 - d/6 = 20/60 hrs. d/30 = 1/3. d = 10 km"
    },
    {
        question: "A boat goes 12 km upstream and 12 km downstream in 5 hours. Stream speed = 1 km/h. Boat speed?",
        options: ["4 km/h", "5 km/h", "6 km/h", "7 km/h"],
        correct: 1,
        explanation: "12/(b-1) + 12/(b+1) = 5. Solving: 5b²-24b-5=0. b = 5 km/h"
    }
];

let currentQ = 0;
let quizScore = 0;
let quizAnswered = false;

function loadQuestion() {
    quizAnswered = false;
    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.style.display = '';
        nextBtn.textContent = 'Next Question →';
    }

    const q = quizQuestions[currentQ];
    const progressFill = document.getElementById('quizProgressFill');
    const progressText = document.getElementById('quizProgressText');

    if (progressFill) progressFill.style.width = `${((currentQ + 1) / quizQuestions.length) * 100}%`;
    if (progressText) progressText.textContent = `${currentQ + 1} / ${quizQuestions.length}`;

    const letters = ['A', 'B', 'C', 'D'];
    let html = `<div class="quiz-question">${q.question}</div><div class="quiz-options">`;
    q.options.forEach((opt, i) => {
        html += `<div class="quiz-option" onclick="selectQuizOption(this, ${i})"><div class="option-letter">${letters[i]}</div><span>${opt}</span></div>`;
    });
    html += `</div><div class="quiz-explanation" id="quizExplanation">💡 <b>Explanation:</b> ${q.explanation}</div>`;

    const body = document.getElementById('quizBody');
    if (body) body.innerHTML = html;
}

function selectQuizOption(el, index) {
    if (quizAnswered) return;
    quizAnswered = true;

    const q = quizQuestions[currentQ];
    const options = document.querySelectorAll('.quiz-option');

    if (index === q.correct) {
        el.classList.add('correct');
        quizScore++;
    } else {
        el.classList.add('wrong');
        options[q.correct].classList.add('correct');
    }

    const explanation = document.getElementById('quizExplanation');
    if (explanation) explanation.classList.add('show');

    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) nextBtn.disabled = false;

    const scoreEl = document.getElementById('quizScore');
    if (scoreEl) scoreEl.textContent = `Score: ${quizScore}/${currentQ + 1}`;

    if (currentQ === quizQuestions.length - 1 && nextBtn) {
        nextBtn.textContent = 'See Results 🎉';
    }
}

function nextQuestion() {
    currentQ++;

    if (currentQ >= quizQuestions.length) {
        const pct = Math.round((quizScore / quizQuestions.length) * 100);
        const body = document.getElementById('quizBody');
        if (body) {
            body.innerHTML = `
                <div style="text-align: center; padding: 2rem 0;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">${pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚'}</div>
                    <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Quiz Complete!</h3>
                    <p style="font-size: 1.1rem; color: var(--gray-400); margin-bottom: 1rem;">
                        You scored <b style="color: white;">${quizScore}/${quizQuestions.length}</b> (${pct}%)
                    </p>
                    <p style="color: var(--gray-500); margin-bottom: 2rem;">
                        ${pct >= 80 ? "Excellent work! You're mastering this topic!" : pct >= 60 ? "Good effort! Keep practicing to improve." : "Keep learning! Try the AI tutor for concept explanations."}
                    </p>
                    <button class="btn btn-primary" onclick="restartQuiz()">🔄 Try Again</button>
                </div>
            `;
        }
        const nextBtn = document.getElementById('quizNextBtn');
        if (nextBtn) nextBtn.style.display = 'none';
        return;
    }

    loadQuestion();
}

function restartQuiz() {
    currentQ = 0;
    quizScore = 0;
    const nextBtn = document.getElementById('quizNextBtn');
    if (nextBtn) {
        nextBtn.style.display = '';
        nextBtn.textContent = 'Next Question →';
        nextBtn.disabled = true;
    }
    const scoreEl = document.getElementById('quizScore');
    if (scoreEl) scoreEl.textContent = 'Score: 0/0';
    loadQuestion();
}

// Initialize quiz on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('quizBody')) {
        loadQuestion();
    }
});

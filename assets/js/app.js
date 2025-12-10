// Questions Array
const questions = [
    {
        question: "What is the capital of Pakistan?",
        options: ["Islamabad", "Karachi", "Lahore", "Quetta"],
        answer: "Islamabad"
    },
    {
        question: "Which language is used for web development?",
        options: ["Python", "HTML", "C++", "Java"],
        answer: "HTML"
    },
    {
        question: "What is 5 + 7?",
        options: ["10", "11", "12", "13"],
        answer: "12"
    }
];

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const questionEl = document.getElementById('question');
const optionsEl = document.querySelector('.options');
const scoreText = document.getElementById('score-text');
const restartBtn = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let score = 0;

// Start Quiz
startBtn.addEventListener('click', () => {
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    loadQuestion();
});

// Load Question
function loadQuestion() {
    nextBtn.disabled = true;
    const currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    optionsEl.innerHTML = '';

    currentQuestion.options.forEach(option => {
        const btn = document.createElement('div');
        btn.textContent = option;
        btn.classList.add('option');
        btn.addEventListener('click', selectOption);
        optionsEl.appendChild(btn);
    });
}

// Option Click
function selectOption(e) {
    const selected = e.target;
    const correctAnswer = questions[currentQuestionIndex].answer;

    if(selected.textContent === correctAnswer){
        selected.classList.add('correct');
        score++;
    } else {
        selected.classList.add('incorrect');
        // Highlight correct option
        Array.from(optionsEl.children).forEach(option => {
            if(option.textContent === correctAnswer){
                option.classList.add('correct');
            }
        });
    }

    Array.from(optionsEl.children).forEach(option => {
        option.style.pointerEvents = 'none';
    });

    nextBtn.disabled = false;
}

// Next Question
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        loadQuestion();
    } else {
        showResult();
    }
});

// Show Result
function showResult(){
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    scoreText.textContent = `You scored ${score} out of ${questions.length}`;
}

// Restart Quiz
restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.style.display = 'none';
    startScreen.style.display = 'block';
});



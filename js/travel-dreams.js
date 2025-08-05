// Travel Dreams Quiz JavaScript

const questions = [
    {
        id: 1,
        title: "Which destination is at the top of our bucket list?",
        image: "🏙️",
        options: [
            { text: "Mumbai", correct: false },
            { text: "Delhi", correct: false },
            { text: "Bangalore", correct: true },
            { text: "Goa", correct: false }
        ]
    },
    {
        id: 2,
        title: "Which movies are at the top of our bucket?",
        image: "🎬",
        options: [
            { text: "3 Idiots and Dangal", correct: false },
            { text: "Rockstar and Zindagi Na Milegi Dobara", correct: true },
            { text: "Queen and Pink", correct: false },
            { text: "Taare Zameen Par and Lagaan", correct: false }
        ]
    },
    {
        id: 3,
        title: "Which trek is at the top of our bucket?",
        image: "🏔️",
        options: [
            { text: "Valley of Flowers", correct: false },
            { text: "Roopkund", correct: false },
            { text: "Kheerganga", correct: true },
            { text: "Hampta Pass", correct: false }
        ]
    },
    {
        id: 4,
        title: "What would we love to experience together?",
        image: "☕",
        options: [
            { text: "Beach resorts and spas", correct: false },
            { text: "In coffee cafes, the games", correct: true },
            { text: "Mountain adventures", correct: false },
            { text: "City shopping tours", correct: false }
        ]
    }
];

let currentQuestion = 0;
let selectedAnswer = null;
let correctAnswers = 0;
let quizCompleted = false;

document.addEventListener('DOMContentLoaded', function() {
    initializeQuiz();
    updateProgress();
});

function initializeQuiz() {
    displayQuestion();
    updateProgress();
}

function displayQuestion() {
    if (currentQuestion >= questions.length) {
        showVictoryModal();
        return;
    }

    const question = questions[currentQuestion];
    const questionCard = document.getElementById('question-card');
    
    questionCard.innerHTML = `
        <div class="question-title">${question.title}</div>
        <div class="question-image">${question.image}</div>
        <div class="options-container">
            ${question.options.map((option, index) => `
                <button class="option-btn" onclick="selectOption(${index})" data-index="${index}">
                    ${option.text}
                </button>
            `).join('')}
        </div>
    `;
    
    selectedAnswer = null;
    updateProgress();
}

function selectOption(index) {
    // Remove previous selection
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Select new option
    const selectedBtn = document.querySelector(`[data-index="${index}"]`);
    selectedBtn.classList.add('selected');
    selectedAnswer = index;
    
    // Enable submit button
    const submitBtn = document.getElementById('check-btn');
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-check-circle"></i><span>Submit Answer</span>';
}

function checkAnswer() {
    if (selectedAnswer === null) {
        showMessage('Please select an answer first! 💕', 2000);
        return;
    }

    const question = questions[currentQuestion];
    const selectedOption = question.options[selectedAnswer];
    const optionButtons = document.querySelectorAll('.option-btn');
    
    // Disable all buttons
    optionButtons.forEach(btn => {
        btn.style.pointerEvents = 'none';
    });
    
    // Show correct/incorrect feedback
    optionButtons.forEach((btn, index) => {
        const option = question.options[index];
        if (option.correct) {
            btn.classList.add('correct');
        } else if (index === selectedAnswer && !option.correct) {
            btn.classList.add('incorrect');
        }
    });
    
    // Update score
    if (selectedOption.correct) {
        correctAnswers++;
        showMessage('🎉 Correct! You know our travel dreams perfectly!', 2000);
    } else {
        showMessage('💕 Almost! But you still understand our hearts.', 2000);
    }
    
    // Disable submit button
    const submitBtn = document.getElementById('check-btn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-clock"></i><span>Next Question</span>';
    
    // Move to next question after delay
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            displayQuestion();
        } else {
            showVictoryModal();
        }
    }, 2000);
}

function updateProgress() {
    const currentQuestionSpan = document.getElementById('current-question');
    const progressFill = document.getElementById('quiz-progress');
    
    currentQuestionSpan.textContent = currentQuestion + 1;
    
    const percentage = ((currentQuestion) / questions.length) * 100;
    progressFill.style.width = percentage + '%';
    
    // Update submit button state
    const submitBtn = document.getElementById('check-btn');
    if (selectedAnswer === null) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-clock"></i><span>Select Answer</span>';
    } else {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-check-circle"></i><span>Submit Answer</span>';
    }
}

function showVictoryModal() {
    const modal = document.getElementById('victory-modal');
    modal.style.display = 'flex';
    modal.classList.add('show');
    
    // Create celebration
    createVictoryCelebration();
}

function createVictoryCelebration() {
    // Create confetti effect
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createConfetti();
        }, i * 50);
    }
    
    // Add sparkle effect to modal
    const modal = document.getElementById('victory-modal');
    modal.style.animation = 'victoryGlow 2s ease-in-out infinite';
}

function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    const shapes = ['💕', '💖', '💗', '💝', '💓', '✨'];
    
    const confetti = document.createElement('div');
    confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    confetti.style.cssText = `
        position: fixed;
        color: ${colors[Math.floor(Math.random() * colors.length)]};
        font-size: ${Math.random() * 20 + 10}px;
        left: ${Math.random() * 100}%;
        top: -20px;
        pointer-events: none;
        z-index: 1000;
        animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        if (document.body.contains(confetti)) {
            document.body.removeChild(confetti);
        }
    }, 5000);
}

function completeGameAndContinue() {
    // Close the victory modal first
    const victoryModal = document.getElementById('victory-modal');
    if (victoryModal) {
        victoryModal.classList.remove('show');
        setTimeout(() => {
            victoryModal.style.display = 'none';
        }, 300);
    }
    
    // Complete the game
    if (typeof completeGame === 'function') {
        completeGame('travel-dreams');
    } else {
        // Fallback: manually update localStorage
        const saved = localStorage.getItem('birthdayGameProgress');
        if (saved) {
            const parsed = JSON.parse(saved);
            const updated = parsed.map(game => {
                if (game.id === 'travel-dreams') {
                    return { ...game, completed: true };
                }
                return game;
            });
            localStorage.setItem('birthdayGameProgress', JSON.stringify(updated));
        }
    }
    
    // Show success message
    if (typeof showMessage === 'function') {
        showMessage('🎉 Travel Dreams completed! Claiming your reward...', 2000);
    }
    
    // Navigate to rewards after a short delay
    setTimeout(() => {
        window.location.href = '../rewards/travel-dreams-reward.html';
    }, 2000);
}

function goBack() {
    window.location.href = '../games.html';
}

// Add CSS animations for travel dreams
if (!document.querySelector('#travelDreamsAnimations')) {
    const style = document.createElement('style');
    style.id = 'travelDreamsAnimations';
    style.textContent = `
        @keyframes confettiFall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        
        @keyframes victoryGlow {
            0%, 100% {
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
            }
            50% {
                box-shadow: 0 15px 35px rgba(255, 107, 107, 0.3);
            }
        }
    `;
    document.head.appendChild(style);
} 
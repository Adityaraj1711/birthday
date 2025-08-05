// Wordle Game JavaScript

const WORDLE_ANSWER = 'NAXIA';
const MAX_ATTEMPTS = 6;
const WORD_LENGTH = 5;

let currentRow = 0;
let currentCell = 0;
let gameBoard = [];
let gameWon = false;
let gameOver = false;

// Initialize the game
document.addEventListener('DOMContentLoaded', function() {
    initializeWordle();
    updateProgress();
});

function initializeWordle() {
    createWordleBoard();
    createKeyboard();
    updateProgress();
}

function createWordleBoard() {
    const board = document.getElementById('wordle-board');
    board.innerHTML = '';
    
    for (let row = 0; row < MAX_ATTEMPTS; row++) {
        const rowElement = document.createElement('div');
        rowElement.className = 'wordle-row';
        
        for (let col = 0; col < WORD_LENGTH; col++) {
            const cell = document.createElement('div');
            cell.className = 'wordle-cell';
            cell.dataset.row = row;
            cell.dataset.col = col;
            rowElement.appendChild(cell);
        }
        
        board.appendChild(rowElement);
    }
}

function createKeyboard() {
    const keyboard = document.getElementById('keyboard');
    keyboard.innerHTML = '';
    
    const keyboardLayout = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['Enter', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Backspace']
    ];
    
    keyboardLayout.forEach((row, rowIndex) => {
        const rowElement = document.createElement('div');
        rowElement.className = 'keyboard-row';
        
        row.forEach(key => {
            const keyElement = document.createElement('button');
            keyElement.className = 'key';
            keyElement.textContent = key;
            
            if (key === 'Enter' || key === 'Backspace') {
                keyElement.classList.add('special');
            }
            
            keyElement.addEventListener('click', () => handleKeyPress(key));
            rowElement.appendChild(keyElement);
        });
        
        keyboard.appendChild(rowElement);
    });
}

function handleKeyPress(key) {
    if (gameOver) return;
    
    if (key === 'Enter') {
        submitGuess();
    } else if (key === 'Backspace') {
        deleteLetter();
    } else if (key.length === 1 && /[A-Z]/.test(key)) {
        addLetter(key);
    }
}

function addLetter(letter) {
    if (currentCell >= WORD_LENGTH) return;
    
    const cell = document.querySelector(`[data-row="${currentRow}"][data-col="${currentCell}"]`);
    if (cell) {
        cell.textContent = letter;
        cell.classList.add('filled');
        currentCell++;
    }
}

function deleteLetter() {
    if (currentCell <= 0) return;
    
    currentCell--;
    const cell = document.querySelector(`[data-row="${currentRow}"][data-col="${currentCell}"]`);
    if (cell) {
        cell.textContent = '';
        cell.classList.remove('filled');
    }
}

function submitGuess() {
    if (currentCell !== WORD_LENGTH) {
        showMessage('Please enter a 5-letter word! 💕', 2000);
        shakeBoard();
        return;
    }
    
    const guess = getCurrentGuess();
    if (!isValidWord(guess)) {
        showMessage('Please enter a valid word! 💕', 2000);
        shakeBoard();
        return;
    }
    
    evaluateGuess(guess);
    currentRow++;
    currentCell = 0;
    updateProgress();
    
    if (gameWon) {
        setTimeout(() => {
            showVictoryModal();
        }, 1000);
    } else if (currentRow >= MAX_ATTEMPTS) {
        setTimeout(() => {
            showGameOverModal();
        }, 1000);
    }
}

function getCurrentGuess() {
    let guess = '';
    for (let i = 0; i < WORD_LENGTH; i++) {
        const cell = document.querySelector(`[data-row="${currentRow}"][data-col="${i}"]`);
        if (cell) {
            guess += cell.textContent;
        }
    }
    return guess;
}

function isValidWord(word) {
    // For this special Wordle, we'll accept any 5-letter word
    // In a real implementation, you'd check against a dictionary
    return word.length === 5 && /^[A-Z]{5}$/.test(word);
}

function evaluateGuess(guess) {
    const answer = WORDLE_ANSWER.split('');
    const guessArray = guess.split('');
    const result = new Array(WORD_LENGTH).fill('absent');
    
    // First pass: mark correct letters
    for (let i = 0; i < WORD_LENGTH; i++) {
        if (guessArray[i] === answer[i]) {
            result[i] = 'correct';
            answer[i] = null; // Mark as used
        }
    }
    
    // Second pass: mark present letters
    for (let i = 0; i < WORD_LENGTH; i++) {
        if (result[i] === 'absent') {
            const index = answer.indexOf(guessArray[i]);
            if (index !== -1) {
                result[i] = 'present';
                answer[index] = null; // Mark as used
            }
        }
    }
    
    // Apply results to cells
    for (let i = 0; i < WORD_LENGTH; i++) {
        const cell = document.querySelector(`[data-row="${currentRow}"][data-col="${i}"]`);
        if (cell) {
            cell.classList.add(result[i]);
        }
    }
    
    // Update keyboard colors
    updateKeyboardColors(guessArray, result);
    
    // Check if won
    if (guess === WORDLE_ANSWER) {
        gameWon = true;
        gameOver = true;
    }
}

function updateKeyboardColors(guess, result) {
    guess.forEach((letter, index) => {
        const keys = document.querySelectorAll('.key');
        const key = Array.from(keys).find(k => k.textContent === letter);
        if (key) {
            const status = result[index];
            if (status === 'correct') {
                key.classList.add('correct');
            } else if (status === 'present' && !key.classList.contains('correct')) {
                key.classList.add('present');
            } else if (status === 'absent' && !key.classList.contains('correct') && !key.classList.contains('present')) {
                key.classList.add('absent');
            }
        }
    });
}

function shakeBoard() {
    const board = document.getElementById('wordle-board');
    board.classList.add('shake');
    setTimeout(() => {
        board.classList.remove('shake');
    }, 500);
}

function updateProgress() {
    const attemptsCount = document.getElementById('attempts-count');
    const progressFill = document.getElementById('wordle-progress');
    
    attemptsCount.textContent = currentRow;
    
    const percentage = (currentRow / MAX_ATTEMPTS) * 100;
    progressFill.style.width = percentage + '%';
    
    // Update check button state
    const checkBtn = document.getElementById('check-btn');
    if (gameOver) {
        checkBtn.disabled = true;
        checkBtn.innerHTML = '<i class="fas fa-check-circle"></i><span>Game Complete</span>';
    } else {
        checkBtn.disabled = false;
        checkBtn.innerHTML = '<i class="fas fa-check-circle"></i><span>Submit Guess</span>';
    }
}

function showVictoryModal() {
    const modal = document.getElementById('victory-modal');
    modal.style.display = 'flex';
    modal.classList.add('show');
    
    // Create celebration
    createVictoryCelebration();
}

function showGameOverModal() {
    gameOver = true;
    showMessage(`Game Over! The word was "${WORDLE_ANSWER}". Try again! 💕`, 4000);
    
    // Reset game after a delay
    setTimeout(() => {
        resetGame();
    }, 4000);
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
        completeGame('wordle');
    } else {
        // Fallback: manually update localStorage
        const saved = localStorage.getItem('birthdayGameProgress');
        if (saved) {
            const parsed = JSON.parse(saved);
            const updated = parsed.map(game => {
                if (game.id === 'wordle') {
                    return { ...game, completed: true };
                }
                return game;
            });
            localStorage.setItem('birthdayGameProgress', JSON.stringify(updated));
        }
    }
    
    // Show success message
    if (typeof showMessage === 'function') {
        showMessage('🎉 Wordle completed! Claiming your reward...', 2000);
    }
    
    // Navigate to rewards after a short delay
    setTimeout(() => {
        window.location.href = '../rewards/wordle-reward.html';
    }, 2000);
}

function resetGame() {
    currentRow = 0;
    currentCell = 0;
    gameWon = false;
    gameOver = false;
    
    // Clear board
    document.querySelectorAll('.wordle-cell').forEach(cell => {
        cell.textContent = '';
        cell.className = 'wordle-cell';
    });
    
    // Reset keyboard
    document.querySelectorAll('.key').forEach(key => {
        key.className = 'key';
        if (key.textContent === 'Enter' || key.textContent === 'Backspace') {
            key.classList.add('special');
        }
    });
    
    updateProgress();
}

function checkWordle() {
    submitGuess();
}

function goBack() {
    window.location.href = '../games.html';
}

// Keyboard event listeners
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        submitGuess();
    } else if (e.key === 'Backspace') {
        deleteLetter();
    } else if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
        addLetter(e.key.toUpperCase());
    }
});

// Add CSS animations for wordle
if (!document.querySelector('#wordleAnimations')) {
    const style = document.createElement('style');
    style.id = 'wordleAnimations';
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
// Birthday Bingo Game Logic

// Bingo traits specific to Naxia
const bingoTraits = [
    "Loves coffee more than sleep ☕",
    "Dances in the kitchen while cooking 💃",
    "Quotes movies at random times 🎬",
    "Sleeps late but still looks beautiful 😴",
    "Has an amazing sense of fashion 👗",
    "Dreams of traveling the world ✈️",
    "Cares deeply about family 👨‍👩‍👧‍👦",
    "Loyal to amazing friends 👭",
    "Passionate about merchandising 💼",
    "Stuck between dreams and responsibilities ⚖️",
    "Has the most beautiful smile 😊",
    "Makes my heart skip beats 💓",
    "🌟 FREE SPACE 🌟",
    "Overthinks everything (adorably) 🤔",
    "Loves romantic gestures 💕",
    "Has incredible work ethic 💪",
    "Misses me as much as I miss her 💔",
    "Believes in doing the right thing ✨",
    "Has eyes that sparkle like stars ⭐",
    "Makes ordinary moments magical ✨",
    "Procrastinates but always delivers 📅",
    "Loves deep conversations 💭",
    "Has a heart of pure gold 💛",
    "Perfectly imperfect in every way 🥰",
    "My greatest love and inspiration 💖"
];

class BingoGame {
    constructor() {
        this.board = [];
        this.markedSquares = new Set();
        this.gameCompleted = false;
        this.initializeGame();
    }

    initializeGame() {
        this.createBoard();
        this.renderBoard();
        this.updateProgress();
    }

    createBoard() {
        // Shuffle traits and assign to board
        const shuffledTraits = [...bingoTraits].sort(() => Math.random() - 0.5);
        
        // Ensure FREE SPACE is in the center
        const freeSpaceIndex = shuffledTraits.findIndex(trait => trait.includes('FREE SPACE'));
        if (freeSpaceIndex !== -1) {
            [shuffledTraits[12], shuffledTraits[freeSpaceIndex]] = [shuffledTraits[freeSpaceIndex], shuffledTraits[12]];
        }
        
        this.board = shuffledTraits;
        
        // Mark free space as completed
        this.markedSquares.add(12);
    }

    renderBoard() {
        const boardElement = document.getElementById('bingo-board');
        boardElement.innerHTML = '';

        this.board.forEach((trait, index) => {
            const square = document.createElement('div');
            square.className = 'bingo-square';
            square.dataset.index = index;
            square.textContent = trait;
            
            if (index === 12) {
                square.classList.add('free-space', 'marked');
            }
            
            if (this.markedSquares.has(index)) {
                square.classList.add('marked');
            }
            
            square.addEventListener('click', () => this.toggleSquare(index));
            
            boardElement.appendChild(square);
        });
    }

    toggleSquare(index) {
        // Don't allow toggling the free space
        if (index === 12) return;
        
        const square = document.querySelector(`[data-index="${index}"]`);
        
        if (this.markedSquares.has(index)) {
            this.markedSquares.delete(index);
            square.classList.remove('marked');
            this.createHeartEffect(square, '💔');
        } else {
            this.markedSquares.add(index);
            square.classList.add('marked');
            this.createHeartEffect(square, '💕');
            
            // Play success sound effect (visual feedback)
            square.style.animation = 'none';
            square.offsetHeight; // Trigger reflow
            square.style.animation = 'markAnimation 0.3s ease-out';
        }
        
        this.updateProgress();
        this.saveGameState();
    }

    createHeartEffect(element, emoji) {
        const rect = element.getBoundingClientRect();
        const heart = document.createElement('div');
        heart.textContent = emoji;
        heart.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 20px;
            pointer-events: none;
            z-index: 1000;
            animation: heartFloat 1s ease-out forwards;
        `;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            if (document.body.contains(heart)) {
                document.body.removeChild(heart);
            }
        }, 1000);
    }

    updateProgress() {
        const markedCount = this.markedSquares.size;
        const progressPercentage = (markedCount / 25) * 100;
        
        document.getElementById('marked-count').textContent = markedCount;
        document.getElementById('bingo-progress').style.width = progressPercentage + '%';
        
        // Enable/disable check button based on progress
        const checkBtn = document.getElementById('check-btn');
        if (markedCount >= 5) {
            checkBtn.disabled = false;
            checkBtn.style.opacity = '1';
        } else {
            checkBtn.disabled = true;
            checkBtn.style.opacity = '0.6';
        }
    }

    checkBingo() {
        if (this.gameCompleted) return;
        
        const winningLines = this.findWinningLines();
        
        if (winningLines.length > 0) {
            this.gameCompleted = true;
            this.highlightWinningLines(winningLines);
            setTimeout(() => this.showVictory(), 800);
        } else {
            this.showEncouragement();
        }
    }

    findWinningLines() {
        const lines = [
            // Rows
            [0, 1, 2, 3, 4],
            [5, 6, 7, 8, 9],
            [10, 11, 12, 13, 14],
            [15, 16, 17, 18, 19],
            [20, 21, 22, 23, 24],
            // Columns
            [0, 5, 10, 15, 20],
            [1, 6, 11, 16, 21],
            [2, 7, 12, 17, 22],
            [3, 8, 13, 18, 23],
            [4, 9, 14, 19, 24],
            // Diagonals
            [0, 6, 12, 18, 24],
            [4, 8, 12, 16, 20]
        ];

        const winningLines = [];
        
        lines.forEach(line => {
            if (line.every(index => this.markedSquares.has(index))) {
                winningLines.push(line);
            }
        });
        
        return winningLines;
    }

    highlightWinningLines(winningLines) {
        winningLines.forEach(line => {
            line.forEach(index => {
                const square = document.querySelector(`[data-index="${index}"]`);
                square.classList.add('winning');
            });
        });
        
        // Create celebration effect
        this.createCelebrationEffect();
    }

    createCelebrationEffect() {
        const celebration = document.createElement('div');
        celebration.className = 'bingo-celebration';
        document.body.appendChild(celebration);
        
        const emojis = ['🎉', '🎊', '💕', '⭐', '🌟', '💖', '🎈', '🥳'];
        
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'celebration-particle';
                particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 2 + 's';
                
                celebration.appendChild(particle);
            }, i * 50);
        }
        
        setTimeout(() => {
            if (document.body.contains(celebration)) {
                document.body.removeChild(celebration);
            }
        }, 3000);
    }

    showVictory() {
        const modal = document.getElementById('victory-modal');
        modal.classList.add('show');
        
        // Add heart rain effect
        this.createHeartRain();
    }

    createHeartRain() {
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.textContent = '💕';
                heart.style.cssText = `
                    position: fixed;
                    left: ${Math.random() * 100}%;
                    top: -50px;
                    font-size: ${Math.random() * 20 + 15}px;
                    pointer-events: none;
                    z-index: 9998;
                    animation: heartRain ${Math.random() * 3 + 2}s linear forwards;
                `;
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    if (document.body.contains(heart)) {
                        document.body.removeChild(heart);
                    }
                }, 5000);
            }, i * 100);
        }
    }

    showEncouragement() {
        const messages = [
            "You're getting close, my love! Keep marking those traits! 💕",
            "Almost there, beautiful! I believe in you! ✨",
            "Keep going, Nazz! You've got this! 💪",
            "So close to victory! Mark a few more traits! 🌟"
        ];
        
        const message = messages[Math.floor(Math.random() * messages.length)];
        showMessage(message, 3000);
    }

    resetGame() {
        this.markedSquares.clear();
        this.gameCompleted = false;
        this.markedSquares.add(12); // Keep free space marked
        
        document.querySelectorAll('.bingo-square').forEach(square => {
            square.classList.remove('marked', 'winning');
            if (square.dataset.index === '12') {
                square.classList.add('marked');
            }
        });
        
        this.updateProgress();
        this.saveGameState();
        
        showMessage("Board reset! Ready for another round? 💕", 2000);
    }

    saveGameState() {
        const gameState = {
            markedSquares: Array.from(this.markedSquares),
            board: this.board,
            gameCompleted: this.gameCompleted
        };
        localStorage.setItem('bingoGameState', JSON.stringify(gameState));
    }

    loadGameState() {
        const saved = localStorage.getItem('bingoGameState');
        if (saved) {
            const gameState = JSON.parse(saved);
            this.markedSquares = new Set(gameState.markedSquares);
            this.board = gameState.board || [...bingoTraits];
            this.gameCompleted = gameState.gameCompleted || false;
            return true;
        }
        return false;
    }
}

// Global game instance
let bingoGame;

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    bingoGame = new BingoGame();
    
    // Try to load saved game state
    if (bingoGame.loadGameState()) {
        bingoGame.renderBoard();
        bingoGame.updateProgress();
    }
});

// Global functions for HTML event handlers
function checkBingo() {
    bingoGame.checkBingo();
}

function resetGame() {
    bingoGame.resetGame();
}

function goBack() {
    window.location.href = '../games.html';
}

function completeGameAndContinue() {
    // Mark game as completed
    gameProgress.completeGame('bingo');
    
    // Hide victory modal
    document.getElementById('victory-modal').classList.remove('show');
    
    // Navigate to reward page
    window.location.href = '../rewards/reward1.html';
}

// Add CSS animations
if (!document.querySelector('#bingoAnimations')) {
    const style = document.createElement('style');
    style.id = 'bingoAnimations';
    style.textContent = `
        @keyframes markAnimation {
            0% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.1);
            }
            100% {
                transform: scale(0.95);
            }
        }
        
        @keyframes heartFloat {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-50px) scale(1.5);
            }
        }
        
        @keyframes heartRain {
            0% {
                opacity: 1;
                transform: translateY(-50px) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translateY(100vh) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        checkBingo();
    } else if (e.key === 'r' || e.key === 'R') {
        resetGame();
    } else if (e.key === 'Escape') {
        goBack();
    }
});

// Auto-save game state periodically
setInterval(() => {
    if (bingoGame) {
        bingoGame.saveGameState();
    }
}, 30000);
// Emoji Story Challenge Game Logic

// Emoji stories about their relationship
const emojiStories = [
    {
        id: 1,
        story: "💻💬💕👋",
        correctAnswer: "We first connected online and started chatting, falling in love through messages",
        hint: "This story is about how we first connected",
        options: [
            "We first connected online and started chatting, falling in love through messages",
            "We met at a coffee shop and had a great conversation",
            "We were introduced by mutual friends at a party",
            "We found each other through a dating app"
        ]
    },
    {
        id: 2,
        story: "📱💭💖🌙",
        correctAnswer: "Late night conversations that made us fall deeper in love",
        hint: "This story is about our late night talks",
        options: [
            "Late night conversations that made us fall deeper in love",
            "We went stargazing together on a beautiful night",
            "We had a romantic dinner under the moonlight",
            "We watched the sunset together"
        ]
    },
    {
        id: 3,
        story: "☕💼👗💕",
        correctAnswer: "Your passion for fashion merchandising and coffee, my perfect Nazz",
        hint: "This story is about your career and interests",
        options: [
            "Your passion for fashion merchandising and coffee, my perfect Nazz",
            "We went shopping together for clothes",
            "We had coffee dates at fashion boutiques",
            "We worked together in the fashion industry"
        ]
    },
    {
        id: 4,
        story: "✈️🌍💭💕",
        correctAnswer: "Your travel dreams and the places we'll visit together someday",
        hint: "This story is about your travel dreams",
        options: [
            "Your travel dreams and the places we'll visit together someday",
            "We went on a world tour together",
            "We met while traveling in different countries",
            "We love exploring new places together"
        ]
    },
    {
        id: 5,
        story: "💔💕💭🌍",
        correctAnswer: "Missing each other across the distance, but our love grows stronger",
        hint: "This story is about our long-distance love",
        options: [
            "Missing each other across the distance, but our love grows stronger",
            "We had a long-distance relationship that didn't work out",
            "We overcame many obstacles to be together",
            "We live in different countries but visit often"
        ]
    }
];

class EmojiStoryGame {
    constructor() {
        this.currentStoryIndex = 0;
        this.score = 0;
        this.selectedAnswer = null;
        this.gameCompleted = false;
        this.initializeGame();
    }

    initializeGame() {
        this.loadGameState();
        this.displayCurrentStory();
        this.updateProgress();
    }

    displayCurrentStory() {
        const story = emojiStories[this.currentStoryIndex];
        
        // Update story display
        document.getElementById('story-number').textContent = story.id;
        document.getElementById('emoji-story').textContent = story.story;
        document.getElementById('story-hint').innerHTML = `<i class="fas fa-lightbulb"></i><span>${story.hint}</span>`;
        
        // Update progress
        document.getElementById('current-story').textContent = this.currentStoryIndex + 1;
        document.getElementById('total-stories').textContent = emojiStories.length;
        document.getElementById('score').textContent = this.score;
        
        // Generate options
        this.generateOptions(story.options);
        
        // Reset selection
        this.selectedAnswer = null;
        this.updateCheckButton();
    }

    generateOptions(options) {
        const optionsGrid = document.getElementById('options-grid');
        optionsGrid.innerHTML = '';
        
        // Shuffle options
        const shuffledOptions = [...options].sort(() => Math.random() - 0.5);
        
        shuffledOptions.forEach((option, index) => {
            const optionBtn = document.createElement('div');
            optionBtn.className = 'option-btn';
            optionBtn.textContent = option;
            optionBtn.dataset.answer = option;
            
            optionBtn.addEventListener('click', () => this.selectAnswer(optionBtn));
            
            optionsGrid.appendChild(optionBtn);
        });
    }

    selectAnswer(optionBtn) {
        // Remove previous selection
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Select new answer
        optionBtn.classList.add('selected');
        this.selectedAnswer = optionBtn.dataset.answer;
        this.updateCheckButton();
        
        // Create heart effect
        this.createHeartEffect(optionBtn);
    }

    createHeartEffect(element) {
        const rect = element.getBoundingClientRect();
        const heart = document.createElement('div');
        heart.textContent = '💕';
        heart.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            font-size: 16px;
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

    updateCheckButton() {
        const checkBtn = document.getElementById('check-btn');
        if (this.selectedAnswer) {
            checkBtn.disabled = false;
            checkBtn.style.opacity = '1';
        } else {
            checkBtn.disabled = true;
            checkBtn.style.opacity = '0.6';
        }
    }

    checkAnswer() {
        if (!this.selectedAnswer) return;
        
        const story = emojiStories[this.currentStoryIndex];
        const isCorrect = this.selectedAnswer === story.correctAnswer;
        
        // Mark correct and incorrect answers
        document.querySelectorAll('.option-btn').forEach(btn => {
            if (btn.dataset.answer === story.correctAnswer) {
                btn.classList.add('correct');
            } else if (btn.classList.contains('selected') && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        // Update score
        if (isCorrect) {
            this.score++;
            this.showFeedback(true);
        } else {
            this.showFeedback(false);
        }
        
        // Disable check button
        document.getElementById('check-btn').disabled = true;
        
        // Move to next story after delay
        setTimeout(() => {
            this.nextStory();
        }, 2000);
    }

    showFeedback(isCorrect) {
        const feedback = document.createElement('div');
        feedback.className = `answer-feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`;
        feedback.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 15px;">
                ${isCorrect ? '✅' : '❌'}
            </div>
            <div style="font-size: 1.2rem; font-weight: 600; margin-bottom: 10px;">
                ${isCorrect ? 'Correct!' : 'Incorrect'}
            </div>
            <div style="font-size: 1rem; color: #4a5568;">
                ${isCorrect ? 'You understand our story perfectly!' : 'The correct answer was: ' + emojiStories[this.currentStoryIndex].correctAnswer}
            </div>
        `;
        
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            feedback.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(feedback)) {
                    document.body.removeChild(feedback);
                }
            }, 300);
        }, 2000);
    }

    nextStory() {
        // Clear previous story
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.remove('selected', 'correct', 'incorrect');
        });
        
        // Add transition animation
        const container = document.querySelector('.story-container');
        container.classList.add('transitioning');
        
        setTimeout(() => {
            this.currentStoryIndex++;
            
            if (this.currentStoryIndex >= emojiStories.length) {
                this.completeGame();
            } else {
                this.displayCurrentStory();
                this.updateProgress();
                container.classList.remove('transitioning');
            }
        }, 500);
    }

    skipStory() {
        this.nextStory();
        showMessage("Story skipped! Don't worry, my love! 💕", 2000);
    }

    completeGame() {
        this.gameCompleted = true;
        this.showVictory();
    }

    showVictory() {
        const modal = document.getElementById('victory-modal');
        modal.classList.add('show');
        
        // Create celebration effect
        this.createCelebrationEffect();
    }

    createCelebrationEffect() {
        const celebration = document.createElement('div');
        celebration.className = 'story-celebration';
        document.body.appendChild(celebration);
        
        const emojis = ['🎉', '🎊', '💕', '⭐', '🌟', '💖', '🎈', '🥳', '📚', '💕'];
        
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

    updateProgress() {
        const progressPercentage = ((this.currentStoryIndex + 1) / emojiStories.length) * 100;
        document.getElementById('story-progress').style.width = progressPercentage + '%';
    }

    saveGameState() {
        const gameState = {
            currentStoryIndex: this.currentStoryIndex,
            score: this.score,
            gameCompleted: this.gameCompleted
        };
        localStorage.setItem('emojiStoryGameState', JSON.stringify(gameState));
    }

    loadGameState() {
        const saved = localStorage.getItem('emojiStoryGameState');
        if (saved) {
            const gameState = JSON.parse(saved);
            this.currentStoryIndex = gameState.currentStoryIndex || 0;
            this.score = gameState.score || 0;
            this.gameCompleted = gameState.gameCompleted || false;
            return true;
        }
        return false;
    }
}

// Global game instance
let emojiStoryGame;

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    emojiStoryGame = new EmojiStoryGame();
});

// Global functions for HTML event handlers
function checkAnswer() {
    emojiStoryGame.checkAnswer();
}

function skipStory() {
    emojiStoryGame.skipStory();
}

function goBack() {
    window.location.href = '../games.html';
}

function completeGameAndContinue() {
    // Mark game as completed
    gameProgress.completeGame('emoji-story');
    
    // Hide victory modal
    document.getElementById('victory-modal').classList.remove('show');
    
    // Navigate to reward page
    window.location.href = '../rewards/reward3.html';
}

// Add CSS animations for emoji story
if (!document.querySelector('#emojiStoryAnimations')) {
    const style = document.createElement('style');
    style.id = 'emojiStoryAnimations';
    style.textContent = `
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
        
        .story-celebration {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9999;
        }
        
        .celebration-particle {
            position: absolute;
            font-size: 24px;
            animation: celebrationFloat 3s ease-out forwards;
        }
        
        @keyframes celebrationFloat {
            0% {
                opacity: 1;
                transform: translateY(0) rotate(0deg) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-200px) rotate(720deg) scale(0.5);
            }
        }
    `;
    document.head.appendChild(style);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        checkAnswer();
    } else if (e.key === 's' || e.key === 'S') {
        skipStory();
    } else if (e.key === 'Escape') {
        goBack();
    }
});

// Auto-save game state periodically
setInterval(() => {
    if (emojiStoryGame) {
        emojiStoryGame.saveGameState();
    }
}, 30000); 
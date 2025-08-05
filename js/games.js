// Games Hub JavaScript

document.addEventListener('DOMContentLoaded', function() {
    updateGameStates();
    updateProgressDisplay();
    initializeGameCards();
});

function updateGameStates() {
    gameProgress.games.forEach(game => {
        const card = document.querySelector(`[data-game="${game.id}"]`);
        if (!card) return;
        
        const statusIcon = document.querySelector(`#status-${game.id}`);
        const playBtn = card.querySelector('.play-btn');
        
        if (!statusIcon || !playBtn) return;
        
        // Update card state
        card.classList.remove('locked', 'completed');
        
        if (game.completed) {
            card.classList.add('completed');
            statusIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
            playBtn.innerHTML = '<span>Play Again</span><i class="fas fa-redo"></i>';
        } else if (game.unlocked) {
            statusIcon.innerHTML = '<i class="fas fa-lock-open"></i>';
            playBtn.innerHTML = '<span>Start Playing</span><i class="fas fa-play"></i>';
        } else {
            card.classList.add('locked');
            statusIcon.innerHTML = '<i class="fas fa-lock"></i>';
            playBtn.innerHTML = '<span>Locked</span><i class="fas fa-lock"></i>';
            playBtn.disabled = true;
        }
    });
}

function updateProgressDisplay() {
    const progressCount = document.getElementById('progress-count');
    const progressFill = document.getElementById('progress-fill');
    const progressDisplay = document.querySelector('.progress-display');
    
    if (!progressCount || !progressFill || !progressDisplay) return;
    
    const completedCount = gameProgress.getCompletedCount();
    const totalGames = gameProgress.games.length;
    const percentage = (completedCount / totalGames) * 100;
    
    progressCount.textContent = completedCount;
    progressFill.style.width = percentage + '%';
    
    // Add celebration effect if all games completed
    if (gameProgress.getAllCompleted()) {
        progressDisplay.classList.add('all-completed');
        setTimeout(() => {
            showCompletionCelebration();
        }, 500);
    }
}

function initializeGameCards() {
    const cards = document.querySelectorAll('.game-card');
    
    cards.forEach((card, index) => {
        // Stagger animation for initial load
        card.style.animationDelay = (index * 0.1) + 's';
        card.classList.add('animate-in');
        
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('locked')) {
                createHoverEffect(this);
            }
        });
        
        // Add click effects for locked games
        card.addEventListener('click', function() {
            if (this.classList.contains('locked')) {
                showLockedMessage(this);
            }
        });
    });
}

function createHoverEffect(card) {
    const rect = card.getBoundingClientRect();
    const hearts = ['💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = (rect.left + Math.random() * rect.width) + 'px';
            heart.style.top = (rect.top + Math.random() * rect.height) + 'px';
            heart.style.fontSize = '16px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.animation = 'floatUp 1.5s ease-out forwards';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (document.body.contains(heart)) {
                    document.body.removeChild(heart);
                }
            }, 1500);
        }, i * 200);
    }
}

function showLockedMessage(card) {
    const gameId = card.dataset.game;
    const gameIndex = gameProgress.games.findIndex(g => g.id === gameId);
    const previousGame = gameProgress.games[gameIndex - 1];
    
    let message = 'Complete the previous game to unlock this one!';
    if (previousGame) {
        message = `Complete "${previousGame.name}" to unlock this game!`;
    }
    
    showMessage(message, 3000);
    
    // Add shake animation
    card.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        card.style.animation = '';
    }, 500);
}

function playGame(gameId) {
    const game = gameProgress.games.find(g => g.id === gameId);
    
    if (!game || !game.unlocked) {
        showLockedMessage(document.querySelector(`[data-game="${gameId}"]`));
        return;
    }
    
    // Add click animation
    const card = document.querySelector(`[data-game="${gameId}"]`);
    card.style.transform = 'scale(0.98)';
    setTimeout(() => {
        card.style.transform = '';
    }, 150);
    
    // Create celebration effect
    particleSystem.createCelebration(card);
    
    // Navigate to game
    setTimeout(() => {
        window.location.href = `games/${gameId}.html`;
    }, 300);
}

function goHome() {
    window.location.href = 'index.html';
}

function checkFinalSurprise() {
    if (gameProgress.getAllCompleted()) {
        window.location.href = 'birthday.html';
    } else {
        const remaining = gameProgress.games.filter(g => !g.completed).length;
        showMessage(`Complete ${remaining} more game${remaining > 1 ? 's' : ''} to unlock your birthday surprise! 🎁`, 4000);
    }
}

function showCompletionCelebration() {
    // Create massive celebration
    const celebrationContainer = document.createElement('div');
    celebrationContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 10000;
    `;
    document.body.appendChild(celebrationContainer);
    
    // Launch confetti
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            createConfetti(celebrationContainer);
        }, i * 50);
    }
    
    // Show completion message
    setTimeout(() => {
        showMessage('🎉 Congratulations! You\'ve completed all games! Your birthday surprise awaits! 🎁', 6000);
    }, 1000);
    
    // Pulse effect on birthday surprise button
    const giftBtn = document.querySelector('.nav-btn:last-child');
    giftBtn.style.animation = 'pulse 1s infinite';
    giftBtn.style.background = 'linear-gradient(45deg, #ff6b6b, #ee5a24)';
    giftBtn.style.color = 'white';
    
    // Clean up celebration
    setTimeout(() => {
        document.body.removeChild(celebrationContainer);
    }, 5000);
}

function createConfetti(container) {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    const shapes = ['●', '▲', '■', '★', '♦', '♠'];
    
    const confetti = document.createElement('div');
    confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    confetti.style.cssText = `
        position: absolute;
        color: ${colors[Math.floor(Math.random() * colors.length)]};
        font-size: ${Math.random() * 20 + 10}px;
        left: ${Math.random() * 100}%;
        top: -20px;
        animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
    `;
    
    container.appendChild(confetti);
    
    setTimeout(() => {
        if (container.contains(confetti)) {
            container.removeChild(confetti);
        }
    }, 5000);
}

// Game completion handler
function completeGame(gameId) {
    if (gameProgress.completeGame(gameId)) {
        // Only update UI if we're on the games hub page
        const gamesHub = document.querySelector('.games-hub');
        if (gamesHub) {
            updateGameStates();
            updateProgressDisplay();
            
            // Show celebration
            const card = document.querySelector(`[data-game="${gameId}"]`);
            if (card) {
                card.classList.add('celebrating');
                if (typeof particleSystem !== 'undefined' && particleSystem.createCelebration) {
                    particleSystem.createCelebration(card);
                }
            }
            
            // Check if next game should be unlocked
            const nextGame = gameProgress.getNextGame();
            if (nextGame) {
                setTimeout(() => {
                    const nextCard = document.querySelector(`[data-game="${nextGame.id}"]`);
                    if (nextCard) {
                        nextCard.classList.add('unlocking');
                        showMessage(`🎉 "${nextGame.name}" has been unlocked!`, 3000);
                    }
                }, 1000);
            }
            
            // Clean up animations
            setTimeout(() => {
                if (card) {
                    card.classList.remove('celebrating');
                }
                const nextCard = document.querySelector(`[data-game="${nextGame?.id}"]`);
                if (nextCard) {
                    nextCard.classList.remove('unlocking');
                }
            }, 1000);
        }
        
        return true;
    }
    return false;
}

// Add CSS animations for games hub
if (!document.querySelector('#gamesAnimations')) {
    const style = document.createElement('style');
    style.id = 'gamesAnimations';
    style.textContent = `
        .animate-in {
            animation: slideInUp 0.6s ease-out both;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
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
        
        .all-completed {
            animation: completionGlow 2s ease-in-out infinite;
        }
        
        @keyframes completionGlow {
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

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        goHome();
    } else if (e.key === 'Enter' && e.ctrlKey) {
        checkFinalSurprise();
    }
});

// Auto-save progress periodically
setInterval(() => {
    gameProgress.saveProgress();
}, 30000); // Save every 30 seconds
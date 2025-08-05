// Rewards JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeRewardPage();
    createCelebrationEffects();
});

function initializeRewardPage() {
    // Add entrance animations
    const elements = document.querySelectorAll('.reward-card, .reward-header');
    elements.forEach((element, index) => {
        element.style.animationDelay = (index * 0.2) + 's';
    });
    
    // Create heart burst effect on load
    setTimeout(() => {
        createHeartBurst();
    }, 1000);
    
    // Add typing effect to message
    typeMessage();
}

function createCelebrationEffects() {
    // Create floating confetti
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createConfetti();
        }, i * 200);
    }
    
    // Create floating hearts
    setInterval(() => {
        createFloatingHeart();
    }, 3000);
}

function createConfetti() {
    const confetti = document.createElement('div');
    const emojis = ['🎉', '🎊', '💕', '⭐', '🌟', '💖', '🎈', '🥳'];
    confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    confetti.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: -50px;
        font-size: ${Math.random() * 20 + 15}px;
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

function createFloatingHeart() {
    const heart = document.createElement('div');
    const hearts = ['💕', '💖', '💗', '💝', '💓'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    heart.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: 100vh;
        font-size: ${Math.random() * 15 + 10}px;
        pointer-events: none;
        z-index: 999;
        animation: heartFloat ${Math.random() * 4 + 3}s ease-out forwards;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (document.body.contains(heart)) {
            document.body.removeChild(heart);
        }
    }, 7000);
}

function createHeartBurst() {
    const burst = document.createElement('div');
    burst.innerHTML = '💕';
    burst.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 100px;
        pointer-events: none;
        z-index: 1001;
        animation: heartBurst 2s ease-out forwards;
    `;
    
    document.body.appendChild(burst);
    
    setTimeout(() => {
        if (document.body.contains(burst)) {
            document.body.removeChild(burst);
        }
    }, 2000);
}

function typeMessage() {
    const messages = document.querySelectorAll('.message-text');
    messages.forEach((message, index) => {
        const text = message.textContent;
        message.textContent = '';
        message.style.opacity = '1';
        
        setTimeout(() => {
            let i = 0;
            const typeInterval = setInterval(() => {
                if (i < text.length) {
                    message.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(typeInterval);
                }
            }, 30);
        }, index * 1000);
    });
}

function continueToNextGame() {
    // Add click animation
    const button = document.querySelector('.continue-btn');
    button.style.transform = 'scale(0.95)';
    
    // Create celebration effect
    particleSystem.createCelebration(button);
    
    setTimeout(() => {
        button.style.transform = '';
        
        // Determine next game based on current page
        const currentPath = window.location.pathname;
        let nextGame = 'travel-dreams'; // Default next game
        
        if (currentPath.includes('reward1.html')) {
            nextGame = 'memory-lane';
        } else if (currentPath.includes('memory-lane-reward.html')) {
            nextGame = 'wordle';
        } else if (currentPath.includes('wordle-reward.html')) {
            nextGame = 'travel-dreams';
        } else if (currentPath.includes('reward2.html')) {
            nextGame = 'travel-dreams';
        } else if (currentPath.includes('reward3.html')) {
            nextGame = 'emoji-story';
        } else if (currentPath.includes('travel-dreams-reward.html')) {
            // Check if all games are completed
            if (gameProgress && gameProgress.getAllCompleted && gameProgress.getAllCompleted()) {
                // All games completed, go to final reward
                window.location.href = '../birthday.html';
                return;
            } else {
                nextGame = 'emoji-story';
            }
        }
        
        // Navigate to next game
        window.location.href = `../games/${nextGame}.html`;
    }, 200);
}

function goHome() {
    const button = document.querySelector('.home-btn');
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        button.style.transform = '';
        window.location.href = '../games.html';
    }, 200);
}

// Add CSS animations for rewards
if (!document.querySelector('#rewardAnimations')) {
    const style = document.createElement('style');
    style.id = 'rewardAnimations';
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
        
        @keyframes heartFloat {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes heartBurst {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            50% {
                transform: translate(-50%, -50%) scale(1.5);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(2);
                opacity: 0;
            }
        }
        
        .reward-card {
            animation: slideInUp 0.8s ease-out both;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        continueToNextGame();
    } else if (e.key === 'Escape') {
        goHome();
    }
});

// Auto-save progress
setInterval(() => {
    gameProgress.saveProgress();
}, 30000); 
// Final Birthday Celebration JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeBirthdayPage();
    createBirthdayEffects();
});

function initializeBirthdayPage() {
    // Add entrance animations
    const elements = document.querySelectorAll('.celebration-card, .birthday-header');
    elements.forEach((element, index) => {
        element.style.animationDelay = (index * 0.3) + 's';
    });
    
    // Create massive celebration effect on load
    setTimeout(() => {
        createMassiveCelebration();
    }, 1000);
    
    // Add typing effect to message
    typeBirthdayMessage();
    
    // Create achievement animations
    animateAchievements();
}

function createBirthdayEffects() {
    // Create floating balloons
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createBalloon();
        }, i * 300);
    }
    
    // Create confetti rain
    setInterval(() => {
        createConfetti();
    }, 2000);
    
    // Create sparkles
    setInterval(() => {
        createSparkle();
    }, 1500);
}

function createBalloon() {
    const balloon = document.createElement('div');
    const balloons = ['🎈', '🎊', '🎉', '🎈', '🎊'];
    balloon.textContent = balloons[Math.floor(Math.random() * balloons.length)];
    
    balloon.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: 100vh;
        font-size: ${Math.random() * 25 + 20}px;
        pointer-events: none;
        z-index: 999;
        animation: balloonFloat ${Math.random() * 8 + 6}s ease-out forwards;
    `;
    
    document.body.appendChild(balloon);
    
    setTimeout(() => {
        if (document.body.contains(balloon)) {
            document.body.removeChild(balloon);
        }
    }, 10000);
}

function createConfetti() {
    const confetti = document.createElement('div');
    const emojis = ['🎉', '🎊', '💕', '⭐', '🌟', '💖', '🎈', '🥳', '🎂', '🎁'];
    confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    confetti.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: -50px;
        font-size: ${Math.random() * 20 + 15}px;
        pointer-events: none;
        z-index: 1000;
        animation: confettiFall ${Math.random() * 4 + 3}s linear forwards;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        if (document.body.contains(confetti)) {
            document.body.removeChild(confetti);
        }
    }, 7000);
}

function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    
    sparkle.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        font-size: ${Math.random() * 15 + 10}px;
        pointer-events: none;
        z-index: 998;
        animation: sparkleBirthday ${Math.random() * 3 + 2}s ease-in-out forwards;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (document.body.contains(sparkle)) {
            document.body.removeChild(sparkle);
        }
    }, 5000);
}

function createMassiveCelebration() {
    // Create heart burst
    const heartBurst = document.createElement('div');
    heartBurst.innerHTML = '💕';
    heartBurst.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 150px;
        pointer-events: none;
        z-index: 1001;
        animation: massiveHeartBurst 3s ease-out forwards;
    `;
    
    document.body.appendChild(heartBurst);
    
    // Create massive confetti explosion
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            const emojis = ['🎉', '🎊', '💕', '⭐', '🌟', '💖', '🎈', '🥳', '🎂', '🎁'];
            particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            particle.style.cssText = `
                position: fixed;
                left: 50%;
                top: 50%;
                font-size: ${Math.random() * 30 + 20}px;
                pointer-events: none;
                z-index: 1000;
                animation: massiveExplosion ${Math.random() * 4 + 3}s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (document.body.contains(particle)) {
                    document.body.removeChild(particle);
                }
            }, 5000);
        }, i * 50);
    }
    
    setTimeout(() => {
        if (document.body.contains(heartBurst)) {
            document.body.removeChild(heartBurst);
        }
    }, 3000);
}

function typeBirthdayMessage() {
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
            }, 25);
        }, index * 2000);
    });
}

function animateAchievements() {
    const achievements = document.querySelectorAll('.achievement-item');
    achievements.forEach((achievement, index) => {
        setTimeout(() => {
            achievement.style.animation = 'achievementPop 0.8s ease-out';
            setTimeout(() => {
                achievement.style.animation = '';
            }, 800);
        }, index * 500);
    });
}

function replayGames() {
    // Reset all game progress
    localStorage.removeItem('birthdayGameProgress');
    localStorage.removeItem('bingoGameState');

    localStorage.removeItem('emojiStoryGameState');
    
    // Add click animation
    const button = document.querySelector('.replay-btn');
    button.style.transform = 'scale(0.95)';
    
    // Create celebration effect
    particleSystem.createCelebration(button);
    
    setTimeout(() => {
        button.style.transform = '';
        // Navigate to games
        window.location.href = 'games.html';
    }, 200);
}

function goHome() {
    const button = document.querySelector('.home-btn');
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        button.style.transform = '';
        window.location.href = 'index.html';
    }, 200);
}

// Add CSS animations for birthday celebration
if (!document.querySelector('#birthdayAnimations')) {
    const style = document.createElement('style');
    style.id = 'birthdayAnimations';
    style.textContent = `
        @keyframes balloonFloat {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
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
        
        @keyframes sparkleBirthday {
            0%, 100% {
                opacity: 0;
                transform: scale(0.5) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1.3) rotate(180deg);
            }
        }
        
        @keyframes massiveHeartBurst {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            50% {
                transform: translate(-50%, -50%) scale(2);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(3);
                opacity: 0;
            }
        }
        
        @keyframes massiveExplosion {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            100% {
                transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(1);
                opacity: 0;
            }
        }
        
        @keyframes achievementPop {
            0% {
                transform: scale(0);
                opacity: 0;
            }
            50% {
                transform: scale(1.2);
                opacity: 1;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
        
        .celebration-card {
            animation: slideInUp 1s ease-out both;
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
    if (e.key === 'r' || e.key === 'R') {
        replayGames();
    } else if (e.key === 'h' || e.key === 'H') {
        goHome();
    } else if (e.key === 'Escape') {
        goHome();
    }
});

// Auto-save progress
setInterval(() => {
    gameProgress.saveProgress();
}, 30000);

// Create periodic celebration effects
setInterval(() => {
    createMassiveCelebration();
}, 30000); // Every 30 seconds 
// Game Progress Management
class GameProgress {
    constructor() {
        this.games = [
            { id: 'bingo', name: 'Birthday Bingo', completed: false, unlocked: true },
            { id: 'memory-lane', name: 'Memory Lane', completed: false, unlocked: false },
            { id: 'wordle', name: 'Wordle', completed: false, unlocked: false },
            { id: 'travel-dreams', name: 'Travel Dreams', completed: false, unlocked: false },
            { id: 'emoji-story', name: 'Emoji Stories', completed: false, unlocked: false }
        ];
        this.loadProgress();
    }

    loadProgress() {
        const saved = localStorage.getItem('birthdayGameProgress');
        if (saved) {
            const parsed = JSON.parse(saved);
            this.games = this.games.map(game => {
                const savedGame = parsed.find(g => g.id === game.id);
                return savedGame ? { ...game, ...savedGame } : game;
            });
        }
    }

    saveProgress() {
        localStorage.setItem('birthdayGameProgress', JSON.stringify(this.games));
    }

    completeGame(gameId) {
        const game = this.games.find(g => g.id === gameId);
        if (game) {
            game.completed = true;
            
            // Unlock next game
            const currentIndex = this.games.findIndex(g => g.id === gameId);
            if (currentIndex < this.games.length - 1) {
                this.games[currentIndex + 1].unlocked = true;
            }
            
            this.saveProgress();
            return true;
        }
        return false;
    }

    getNextGame() {
        return this.games.find(game => game.unlocked && !game.completed);
    }

    getAllCompleted() {
        return this.games.every(game => game.completed);
    }

    getCompletedCount() {
        return this.games.filter(game => game.completed).length;
    }
}

// Global game progress instance
const gameProgress = new GameProgress();

// Heart Animation Helper
function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    heart.style.animation = 'floatUp 2s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        document.body.removeChild(heart);
    }, 2000);
}

// Add floating heart animation to CSS if not exists
if (!document.querySelector('#floatUpStyle')) {
    const style = document.createElement('style');
    style.id = 'floatUpStyle';
    style.textContent = `
        @keyframes floatUp {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-100px) scale(1.5);
            }
        }
    `;
    document.head.appendChild(style);
}

// Particle System for Celebrations
class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    createCelebration(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createParticle(centerX, centerY);
            }, i * 50);
        }
    }

    createParticle(x, y) {
        const particles = ['✨', '🎉', '💖', '🌟', '💕'];
        const particle = document.createElement('div');
        particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = '16px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.style.animation = `particleFloat 1.5s ease-out forwards`;
        particle.style.setProperty('--vx', vx + 'px');
        particle.style.setProperty('--vy', vy + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        }, 1500);
    }
}

// Add particle animation CSS
if (!document.querySelector('#particleStyle')) {
    const style = document.createElement('style');
    style.id = 'particleStyle';
    style.textContent = `
        @keyframes particleFloat {
            0% {
                opacity: 1;
                transform: translate(0, 0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(var(--vx), var(--vy)) scale(0.5);
            }
        }
    `;
    document.head.appendChild(style);
}

const particleSystem = new ParticleSystem();

// Navigation Functions
function startJourney() {
    const button = document.querySelector('.start-journey-btn');
    
    // Create celebration effect
    particleSystem.createCelebration(button);
    
    // Add click animation
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        button.style.transform = '';
        window.location.href = 'games.html';
    }, 200);
}

// Interactive Elements
document.addEventListener('DOMContentLoaded', function() {
    // Add click effect to preview cards
    const previewCards = document.querySelectorAll('.preview-card');
    previewCards.forEach(card => {
        card.addEventListener('click', function() {
            particleSystem.createCelebration(this);
        });
    });

    // Add hover effects with hearts
    const heartElements = document.querySelectorAll('.card-icon, .name-highlight');
    heartElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const rect = this.getBoundingClientRect();
            createFloatingHeart(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2
            );
        });
    });

    // Typing effect for love message
    const loveMessage = document.querySelector('.love-message');
    if (loveMessage) {
        const text = loveMessage.textContent;
        loveMessage.textContent = '';
        loveMessage.style.opacity = '1';
        
        let i = 0;
        const typeEffect = setInterval(() => {
            if (i < text.length) {
                loveMessage.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeEffect);
            }
        }, 30);
    }

    // Add sparkle effects on scroll
    let sparkleTimer;
    window.addEventListener('scroll', function() {
        clearTimeout(sparkleTimer);
        sparkleTimer = setTimeout(() => {
            const sparkleElements = document.querySelectorAll('.preview-icon');
            sparkleElements.forEach((element, index) => {
                setTimeout(() => {
                    const rect = element.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        createFloatingHeart(
                            rect.left + Math.random() * rect.width,
                            rect.top + Math.random() * rect.height
                        );
                    }
                }, index * 200);
            });
        }, 100);
    });

    // Background music controls (if audio files are added later)
    let audioContext;
    const initAudio = () => {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    };

    document.addEventListener('click', initAudio, { once: true });
});

// Utility Functions
function showMessage(message, duration = 3000) {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 255, 255, 0.95);
        padding: 15px 30px;
        border-radius: 25px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        color: #2d3748;
        animation: slideDown 0.3s ease-out;
    `;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'slideUp 0.3s ease-out forwards';
        setTimeout(() => {
            if (document.body.contains(messageDiv)) {
                document.body.removeChild(messageDiv);
            }
        }, 300);
    }, duration);
}

// Add message animations
if (!document.querySelector('#messageStyle')) {
    const style = document.createElement('style');
    style.id = 'messageStyle';
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
        @keyframes slideUp {
            from {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            to {
                opacity: 0;
                transform: translateX(-50%) translateY(-20px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Easter egg: Konami code for special surprise
const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.code === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            konamiIndex = 0;
            triggerSpecialSurprise();
        }
    } else {
        konamiIndex = 0;
    }
});

function triggerSpecialSurprise() {
    showMessage('💕 Special surprise unlocked! You found the secret code! 💕', 5000);
    
    // Create massive heart explosion
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createFloatingHeart(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }, i * 100);
    }
    
    // Change background temporarily
    const originalBackground = document.body.style.background;
    document.body.style.background = 'linear-gradient(45deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)';
    
    setTimeout(() => {
        document.body.style.background = originalBackground;
    }, 5000);
}
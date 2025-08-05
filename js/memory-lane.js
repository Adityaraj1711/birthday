// Memory Lane Game JavaScript

// Memory data for the timeline
const memories = [
    {
        id: 1,
        title: "Our First Connection",
        date: "February 2024",
        description: "Oh, that wedding! Where I was supposed to be a gentleman but ended up being a total creep, staring at you the entire night. My poor eyes were so confused - they forgot how to look anywhere else! And the next day? Even worse - they turned into search engines, constantly scanning for you. I blame you entirely for this embarrassing behavior, my love.",
        icon: "fas fa-heart",
        photoTitle: "The Staring Contest",
        photoSubtitle: "Where my subtlety died"
    },
    {
        id: 2,
        title: "Knowing You Better",
        date: "April 2024",
        description: "Ah yes, the infamous Instagram request saga! Look at me being all 'brave' and sliding into your DMs like some sort of digital Romeo. And that call where I asked for your number? My hands were literally shaking - such courage, much wow! Thank you for not blocking me immediately, Nazz. That was very kind of you.",
        icon: "fas fa-seedling",
        photoTitle: "Digital Courage",
        photoSubtitle: "When Instagram became Cupid"
    },
    {
        id: 3,
        title: "Daily Moments",
        date: "June 2024",
        description: "The day you decided to be my personal life coach and showed me how beautiful the world could be. Your principles, your teachings - honestly, you turned me into a better human being. I still follow everything you taught me (yes, I'm that obsessed with your wisdom). Thanks for fixing my broken worldview, my beautiful teacher.",
        icon: "fas fa-graduation-cap",
        photoTitle: "Life Lessons",
        photoSubtitle: "When you became my guru"
    },
    {
        id: 4,
        title: "Special Moments",
        date: "August 2024",
        description: "The first time you sang for me - angels wept with joy! And then I had the audacity to sing back to you. I'm still apologizing for that torture session, but hey, you asked for it! Your voice: pure magic. My voice: please forgive me, darling. At least we balanced each other out, right?",
        icon: "fas fa-music",
        photoTitle: "Musical Disasters",
        photoSubtitle: "Beauty and the Beast vocals"
    },
    {
        id: 5,
        title: "Future Dreams",
        date: "September 2024",
        description: "Remember when we got all dreamy about moving to the same city? And that adorable promise to meet next year? Look at us being all romantic and planning our future like proper adults. Distance is just a number, right? Right?! (Please say yes, I'm running out of optimistic quotes.)",
        icon: "fas fa-star",
        photoTitle: "Dream Planners",
        photoSubtitle: "Making promises we'll definitely keep"
    },
    {
        id: 6,
        title: "Our Love Story",
        date: "Till The Day",
        description: "Our love story is so complicated that Gen Alpha kids would need subtitles to understand it. But honestly? I'm ridiculously proud of this beautiful mess we've created. Sure, this generation will never get our vibe, but who cares? I just hate that I can't be annoying you in person right now. Missing you is my full-time job, Nazz.",
        icon: "fas fa-book-heart",
        photoTitle: "Our Complicated Beautiful Mess",
        photoSubtitle: "A love story too good for this generation"
    }
];

let visitedMemories = new Set();
let currentMemoryIndex = 0;

document.addEventListener('DOMContentLoaded', function() {
    initializeMemoryLane();
    updateProgress();
});

function initializeMemoryLane() {
    const timeline = document.getElementById('timeline');
    
    // Create timeline items
    memories.forEach((memory, index) => {
        const timelineItem = createTimelineItem(memory, index);
        timeline.appendChild(timelineItem);
    });
    
    // Update total memories count
    document.getElementById('total-memories').textContent = memories.length;
}

function createTimelineItem(memory, index) {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.dataset.memoryId = memory.id;
    
    const isEven = index % 2 === 0;
    
    item.innerHTML = `
        <div class="timeline-marker ${isEven ? 'left' : 'right'}">
            <div class="marker-icon">
                <i class="${memory.icon}"></i>
            </div>
            <div class="marker-line"></div>
        </div>
        <div class="timeline-content ${isEven ? 'left' : 'right'}">
            <div class="memory-card" onclick="openMemory(${memory.id})">
                <div class="memory-header">
                    <h3 class="memory-title">${memory.title}</h3>
                    <div class="memory-date">${memory.date}</div>
                </div>
                <div class="memory-preview">
                    <p class="preview-text">${memory.description.substring(0, 100)}...</p>
                    <p class="full-text" style="display: none;">${memory.description}</p>
                    <button class="expand-btn" onclick="toggleDescription(${memory.id}, event)">
                        <span>Read More</span>
                        <i class="fas fa-chevron-down"></i>
                    </button>
                </div>
                <div class="memory-status">
                    <i class="fas fa-lock"></i>
                    <span>Click to unlock</span>
                </div>
            </div>
        </div>
    `;
    
    return item;
}

function toggleDescription(memoryId, event) {
    // Prevent the memory card click event from firing
    event.stopPropagation();
    
    const timelineItem = document.querySelector(`[data-memory-id="${memoryId}"]`);
    const previewText = timelineItem.querySelector('.preview-text');
    const fullText = timelineItem.querySelector('.full-text');
    const expandBtn = timelineItem.querySelector('.expand-btn');
    
    if (fullText.style.display === 'none') {
        // Expand
        previewText.style.display = 'none';
        fullText.style.display = 'block';
        expandBtn.innerHTML = '<span>Read Less</span><i class="fas fa-chevron-up"></i>';
    } else {
        // Collapse
        previewText.style.display = 'block';
        fullText.style.display = 'none';
        expandBtn.innerHTML = '<span>Read More</span><i class="fas fa-chevron-down"></i>';
    }
}

function openMemory(memoryId) {
    const memory = memories.find(m => m.id === memoryId);
    if (!memory) return;
    
    // Mark as visited
    visitedMemories.add(memoryId);
    updateProgress();
    
    // Update timeline item
    const timelineItem = document.querySelector(`[data-memory-id="${memoryId}"]`);
    const memoryCard = timelineItem.querySelector('.memory-card');
    const memoryStatus = timelineItem.querySelector('.memory-status');
    
    memoryCard.classList.add('visited');
    memoryStatus.innerHTML = '<i class="fas fa-check-circle"></i><span>Visited</span>';
    
    // Populate modal
    document.getElementById('memory-icon').innerHTML = `<i class="${memory.icon}"></i>`;
    document.getElementById('memory-title').textContent = memory.title;
    document.getElementById('memory-date').textContent = memory.date;
    document.getElementById('memory-description').textContent = memory.description;
    document.getElementById('photo-title').textContent = memory.photoTitle;
    document.getElementById('photo-subtitle').textContent = memory.photoSubtitle;
    
    // Show modal with animation
    const modal = document.getElementById('memory-modal');
    modal.style.display = 'flex';
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
    
    // Create celebration effect
    createMemoryCelebration(timelineItem);
}

function closeMemory() {
    const modal = document.getElementById('memory-modal');
    modal.style.opacity = '0';
    
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
    
    // Check if all memories visited
    if (visitedMemories.size === memories.length) {
        setTimeout(() => {
            showVictoryModal();
        }, 500);
    }
}

function updateProgress() {
    const visitedCount = document.getElementById('visited-count');
    const progressFill = document.getElementById('memory-progress');
    
    visitedCount.textContent = visitedMemories.size;
    
    const percentage = (visitedMemories.size / memories.length) * 100;
    progressFill.style.width = percentage + '%';
    
    // Update check button state
    const checkBtn = document.getElementById('check-btn');
    if (visitedMemories.size === memories.length) {
        checkBtn.classList.add('ready');
        checkBtn.innerHTML = '<i class="fas fa-check-circle"></i><span>Complete Journey</span>';
    } else {
        checkBtn.classList.remove('ready');
        checkBtn.innerHTML = '<i class="fas fa-clock"></i><span>Visit All Memories</span>';
    }
}

function checkCompletion() {
    if (visitedMemories.size === memories.length) {
        showVictoryModal();
    } else {
        const remaining = memories.length - visitedMemories.size;
        showMessage(`Visit ${remaining} more memory${remaining > 1 ? 'ies' : 'y'} to complete your journey! 💕`, 3000);
        
        // Highlight unvisited memories
        memories.forEach(memory => {
            if (!visitedMemories.has(memory.id)) {
                const timelineItem = document.querySelector(`[data-memory-id="${memory.id}"]`);
                timelineItem.style.animation = 'pulse 1s ease-in-out';
                setTimeout(() => {
                    timelineItem.style.animation = '';
                }, 1000);
            }
        });
    }
}

function showVictoryModal() {
    const modal = document.getElementById('victory-modal');
    
    if (modal) {
        modal.style.display = 'flex';
        modal.classList.add('show');
        
        // Create massive celebration
        createVictoryCelebration();
    }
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
        completeGame('memory-lane');
    } else {
        // Fallback: manually update localStorage
        const saved = localStorage.getItem('birthdayGameProgress');
        if (saved) {
            const parsed = JSON.parse(saved);
            const updated = parsed.map(game => {
                if (game.id === 'memory-lane') {
                    return { ...game, completed: true };
                }
                return game;
            });
            localStorage.setItem('birthdayGameProgress', JSON.stringify(updated));
        }
    }
    
    // Show success message
    if (typeof showMessage === 'function') {
        showMessage('🎉 Memory Lane completed! Claiming your reward...', 2000);
    }
    
    // Navigate to rewards after a short delay
    setTimeout(() => {
        window.location.href = '../rewards/memory-lane-reward.html';
    }, 2000);
}

function createMemoryCelebration(element) {
    const rect = element.getBoundingClientRect();
    const hearts = ['💕', '💖', '💗', '💝', '💓'];
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.cssText = `
                position: fixed;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                font-size: 20px;
                pointer-events: none;
                z-index: 1000;
                animation: floatUp 2s ease-out forwards;
            `;
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (document.body.contains(heart)) {
                    document.body.removeChild(heart);
                }
            }, 2000);
        }, i * 100);
    }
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

function goBack() {
    window.location.href = '../games.html';
}

// Add CSS animations for memory lane
if (!document.querySelector('#memoryLaneAnimations')) {
    const style = document.createElement('style');
    style.id = 'memoryLaneAnimations';
    style.textContent = `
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
        
        @keyframes victoryGlow {
            0%, 100% {
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
            }
            50% {
                box-shadow: 0 15px 35px rgba(255, 107, 107, 0.3);
            }
        }
        
        .memory-card.visited {
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            color: white;
            transform: scale(1.02);
        }
        
        .memory-card.visited .memory-status {
            color: rgba(255, 255, 255, 0.8);
        }
        
        .action-btn.ready {
            background: linear-gradient(135deg, #4ecdc4, #44a08d);
            animation: readyPulse 2s ease-in-out infinite;
        }
        
        @keyframes readyPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
    `;
    document.head.appendChild(style);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const memoryModal = document.getElementById('memory-modal');
        const victoryModal = document.getElementById('victory-modal');
        
        if (memoryModal.style.display === 'flex') {
            closeMemory();
        } else if (victoryModal.style.display === 'flex') {
            completeGameAndContinue();
        } else {
            goBack();
        }
    }
}); 
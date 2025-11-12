// ===== GLOBAL VARIABLES =====
let currentTheme = 'light';
let gameState = 'ready'; // ready, playing, paused, gameOver
let gameScore = 0;
let gameLives = 3;
let gameHighScore = localStorage.getItem('ciartecHighScore') || 0;
let gameInterval = null;
let trashPosition = { x: 200, y: 200 };
let leaves = [];
let humans = [];
let keys = {};

// ===== DOM ELEMENTS =====
let themeToggle, navMenu, navToggle, navClose, navLinks, scrollUp;
let gameBoard, gameOverlay, trash, scoreElement, livesElement, highScoreElement;
let startBtn, pauseBtn, resetBtn;

// Initialize DOM elements when page loads
function initDOMElements() {
    themeToggle = document.getElementById('theme-toggle');
    navMenu = document.getElementById('nav-menu');
    navToggle = document.getElementById('nav-toggle');
    navClose = document.getElementById('nav-close');
    navLinks = document.querySelectorAll('.nav__link');
    scrollUp = document.getElementById('scroll-up');
    gameBoard = document.getElementById('game-board');
    gameOverlay = document.getElementById('game-overlay');
    trash = document.getElementById('trash');
    scoreElement = document.getElementById('score');
    livesElement = document.getElementById('lives');
    highScoreElement = document.getElementById('high-score');
    startBtn = document.getElementById('start-btn');
    pauseBtn = document.getElementById('pause-btn');
    resetBtn = document.getElementById('reset-btn');
}

// ===== THEME MANAGEMENT =====
function initTheme() {
    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('ciartecTheme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        currentTheme = savedTheme;
    } else if (systemPrefersDark) {
        currentTheme = 'dark';
    }
    
    applyTheme();
}

function applyTheme() {
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.classList.remove('dark-theme');
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    
    localStorage.setItem('ciartecTheme', currentTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme();
    
    // Add animation class for smooth transition
    body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        body.style.transition = '';
    }, 300);
}

// ===== NAVIGATION =====
function showMenu() {
    if (navMenu) {
        navMenu.classList.add('show-menu');
        document.body.style.overflow = 'hidden';
    }
}

function hideMenu() {
    if (navMenu) {
        navMenu.classList.remove('show-menu');
        document.body.style.overflow = '';
    }
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const elementPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
    hideMenu();
}

function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active-link'));
            if (navLink) navLink.classList.add('active-link');
        }
    });
}

// ===== SCROLL UP =====
function showScrollUp() {
    if (scrollUp) {
        if (window.scrollY >= 200) {
            scrollUp.classList.add('show-scroll');
        } else {
            scrollUp.classList.remove('show-scroll');
        }
    }
}

// ===== GAME LOGIC =====
function initGame() {
    // Reset game state
    gameState = 'ready';
    gameScore = 0;
    gameLives = 3;
    trashPosition = { x: 200, y: 200 };
    leaves = [];
    humans = [];
    
    // Clear game board
    if (gameBoard) {
        gameBoard.innerHTML = `
            <div class="game__trash" id="trash"></div>
            <div class="game__overlay" id="game-overlay">
                <div class="game__message">
                    <h3>Pressione "Iniciar" para começar!</h3>
                    <p>Use as setas ou WASD para mover</p>
                </div>
            </div>
        `;
        
        // Update references
        trash = document.getElementById('trash');
        gameOverlay = document.getElementById('game-overlay');
    }
    
    // Update UI
    updateGameUI();
    showGameOverlay();
}

function startGame() {
    gameState = 'playing';
    gameScore = 0;
    gameLives = 3;
    trashPosition = { x: 200, y: 200 };
    
    // Create leaves
    leaves = [];
    for (let i = 0; i < 20; i++) {
        leaves.push({
            id: i,
            x: Math.random() * 360 + 20,
            y: Math.random() * 360 + 20,
            collected: false
        });
    }
    
    // Create humans
    humans = [];
    for (let i = 0; i < 3; i++) {
        humans.push({
            id: i,
            x: Math.random() * 360 + 20,
            y: Math.random() * 360 + 20,
            direction: Math.random() * Math.PI * 2,
            speed: 1
        });
    }
    
    // Render game elements
    renderGameElements();
    hideGameOverlay();
    updateGameUI();
    
    // Start game loop
    gameInterval = setInterval(updateGame, 100);
}

function pauseGame() {
    if (gameState === 'playing') {
        gameState = 'paused';
        clearInterval(gameInterval);
        showGameOverlay();
        if (gameOverlay) {
            gameOverlay.innerHTML = `
                <div class="game__message">
                    <h3>Jogo Pausado</h3>
                    <p>Pressione "Continuar" para retomar</p>
                </div>
            `;
        }
    } else if (gameState === 'paused') {
        gameState = 'playing';
        hideGameOverlay();
        gameInterval = setInterval(updateGame, 100);
    }
    updateGameUI();
}

function resetGame() {
    clearInterval(gameInterval);
    initGame();
}

function updateGame() {
    if (gameState !== 'playing') return;
    
    // Move trash
    moveTrash();
    
    // Check collisions with leaves
    checkLeafCollisions();
    
    // Move humans
    moveHumans();
    
    // Check collisions with humans
    checkHumanCollisions();
    
    // Check win condition
    checkWinCondition();
    
    // Update UI
    updateGameUI();
}

function moveTrash() {
    const speed = 3;
    let newX = trashPosition.x;
    let newY = trashPosition.y;
    
    if (keys.ArrowLeft || keys.a || keys.A) newX = Math.max(10, newX - speed);
    if (keys.ArrowRight || keys.d || keys.D) newX = Math.min(370, newX + speed);
    if (keys.ArrowUp || keys.w || keys.W) newY = Math.max(10, newY - speed);
    if (keys.ArrowDown || keys.s || keys.S) newY = Math.min(370, newY + speed);
    
    trashPosition = { x: newX, y: newY };
    if (trash) {
        trash.style.left = (newX - 10) + 'px';
        trash.style.top = (newY - 10) + 'px';
    }
}

function checkLeafCollisions() {
    leaves.forEach(leaf => {
        if (leaf.collected) return;
        
        const distance = Math.sqrt(
            Math.pow(leaf.x - trashPosition.x, 2) + Math.pow(leaf.y - trashPosition.y, 2)
        );
        
        if (distance < 25) {
            leaf.collected = true;
            gameScore += 10;
            
            // Remove leaf from DOM
            if (gameBoard) {
                const leafElement = gameBoard.querySelector(`[data-leaf-id="${leaf.id}"]`);
                if (leafElement) {
                    leafElement.remove();
                }
            }
        }
    });
}

function moveHumans() {
    humans.forEach(human => {
        const newX = human.x + Math.cos(human.direction) * human.speed;
        const newY = human.y + Math.sin(human.direction) * human.speed;
        
        // Bounce off walls
        let newDirection = human.direction;
        if (newX <= 10 || newX >= 370) {
            newDirection = Math.PI - human.direction;
        }
        if (newY <= 10 || newY >= 370) {
            newDirection = -human.direction;
        }
        
        human.x = Math.max(10, Math.min(370, newX));
        human.y = Math.max(10, Math.min(370, newY));
        human.direction = newDirection;
        
        // Update DOM position
        if (gameBoard) {
            const humanElement = gameBoard.querySelector(`[data-human-id="${human.id}"]`);
            if (humanElement) {
                humanElement.style.left = (human.x - 10) + 'px';
                humanElement.style.top = (human.y - 10) + 'px';
            }
        }
    });
}

function checkHumanCollisions() {
    const hitHuman = humans.some(human => {
        const distance = Math.sqrt(
            Math.pow(human.x - trashPosition.x, 2) + Math.pow(human.y - trashPosition.y, 2)
        );
        return distance < 25;
    });
    
    if (hitHuman) {
        gameLives--;
        if (gameLives <= 0) {
            endGame();
        } else {
            // Reset trash position
            trashPosition = { x: 200, y: 200 };
            if (trash) {
                trash.style.left = '190px';
                trash.style.top = '190px';
            }
        }
    }
}

function checkWinCondition() {
    const remainingLeaves = leaves.filter(leaf => !leaf.collected).length;
    if (remainingLeaves === 0) {
        endGame(true);
    }
}

function endGame(won = false) {
    gameState = 'gameOver';
    clearInterval(gameInterval);
    
    if (won) {
        gameHighScore = Math.max(gameHighScore, gameScore);
        localStorage.setItem('ciartecHighScore', gameHighScore);
    }
    
    showGameOverlay();
    if (gameOverlay) {
        gameOverlay.innerHTML = `
            <div class="game__message">
                <h3>${won ? 'Parabéns! Você venceu!' : 'Fim de Jogo!'}</h3>
                <p>Pontuação: ${gameScore}</p>
                <p>Vidas: ${gameLives}</p>
                ${won ? '<p>Você coletou todas as folhas!</p>' : ''}
            </div>
        `;
    }
    
    updateGameUI();
}

function renderGameElements() {
    if (!gameBoard) return;
    
    // Clear existing elements
    const existingLeaves = gameBoard.querySelectorAll('.game__leaf');
    const existingHumans = gameBoard.querySelectorAll('.game__human');
    existingLeaves.forEach(leaf => leaf.remove());
    existingHumans.forEach(human => human.remove());
    
    // Render leaves
    leaves.forEach(leaf => {
        if (!leaf.collected) {
            const leafElement = document.createElement('div');
            leafElement.className = 'game__leaf';
            leafElement.style.left = (leaf.x - 7.5) + 'px';
            leafElement.style.top = (leaf.y - 7.5) + 'px';
            leafElement.setAttribute('data-leaf-id', leaf.id);
            gameBoard.appendChild(leafElement);
        }
    });
    
    // Render humans
    humans.forEach(human => {
        const humanElement = document.createElement('div');
        humanElement.className = 'game__human';
        humanElement.style.left = (human.x - 10) + 'px';
        humanElement.style.top = (human.y - 10) + 'px';
        humanElement.setAttribute('data-human-id', human.id);
        gameBoard.appendChild(humanElement);
    });
}

function showGameOverlay() {
    if (gameOverlay) {
        gameOverlay.style.display = 'flex';
    }
}

function hideGameOverlay() {
    if (gameOverlay) {
        gameOverlay.style.display = 'none';
    }
}

function updateGameUI() {
    if (scoreElement) scoreElement.textContent = gameScore;
    if (livesElement) livesElement.textContent = gameLives;
    if (highScoreElement) highScoreElement.textContent = gameHighScore;
    
    // Update button states
    if (gameState === 'ready') {
        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = 'Iniciar';
        }
        if (pauseBtn) {
            pauseBtn.disabled = true;
            pauseBtn.textContent = 'Pausar';
        }
    } else if (gameState === 'playing') {
        if (startBtn) {
            startBtn.disabled = true;
            startBtn.textContent = 'Iniciar';
        }
        if (pauseBtn) {
            pauseBtn.disabled = false;
            pauseBtn.textContent = 'Pausar';
        }
    } else if (gameState === 'paused') {
        if (startBtn) {
            startBtn.disabled = true;
            startBtn.textContent = 'Iniciar';
        }
        if (pauseBtn) {
            pauseBtn.disabled = false;
            pauseBtn.textContent = 'Continuar';
        }
    } else if (gameState === 'gameOver') {
        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = 'Iniciar';
        }
        if (pauseBtn) {
            pauseBtn.disabled = true;
            pauseBtn.textContent = 'Pausar';
        }
    }
}

// ===== KEYBOARD EVENTS =====
function handleKeyDown(e) {
    keys[e.key] = true;
    
    // Prevent default for game keys
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
        e.preventDefault();
    }
}

function handleKeyUp(e) {
    keys[e.key] = false;
}


// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.about__card, .services__card');
    animateElements.forEach(el => observer.observe(el));
}

// ===== EVENT LISTENERS =====
function initEventListeners() {
    // Theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Navigation
    if (navToggle) {
        navToggle.addEventListener('click', showMenu);
    }
    if (navClose) {
        navClose.addEventListener('click', hideMenu);
    }
    if (navLinks) {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = link.getAttribute('href').substring(1);
                scrollToSection(sectionId);
            });
        });
    }
    
    // Scroll events
    window.addEventListener('scroll', () => {
        updateActiveLink();
        showScrollUp();
    });
    
    // Scroll up button
    if (scrollUp) {
        scrollUp.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Game controls
    if (startBtn) {
        startBtn.addEventListener('click', startGame);
    }
    if (pauseBtn) {
        pauseBtn.addEventListener('click', pauseGame);
    }
    if (resetBtn) {
        resetBtn.addEventListener('click', resetGame);
    }
    
    // Keyboard events
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    
    // System theme change detection
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('ciartecTheme')) {
            currentTheme = e.matches ? 'dark' : 'light';
            applyTheme();
        }
    });
}

// ===== INITIALIZATION =====
function init() {
    initDOMElements();
    initTheme();
    initEventListeners();
    initScrollAnimations();
    initGame();
    
    // Add loading animation
    document.body.classList.add('loaded');
}

// ===== START APPLICATION =====
document.addEventListener('DOMContentLoaded', init);

// ===== SERVICE WORKER REGISTRATION =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

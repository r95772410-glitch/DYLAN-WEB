const articles = {
    pioneer: "The only way to do great work is to love what you do.",
    code: "Any fool can write code that a computer can understand."
};

let currentMode = 'classic';
const input = document.getElementById('hidden-input');
const display = document.getElementById('display-content');
const canvas = document.getElementById('special-canvas');
const ctx = canvas.getContext('2d');

// --- 模式切换 ---
function switchMode(mode) {
    currentMode = mode;
    resetGame();
    document.getElementById('library-menu').classList.toggle('hidden', mode !== 'library');
    canvas.classList.toggle('hidden', mode !== 'rain' && mode !== 'flash');
    document.getElementById('display-content').classList.toggle('hidden', mode === 'rain' || mode === 'flash');
    
    if(mode === 'classic') initClassic();
    if(mode === 'rain') initRain();
}

// --- 书架功能 ---
function loadArticle() {
    const key = document.getElementById('article-select').value;
    if(articles[key]) {
        renderText(articles[key]);
    }
}

function renderText(text) {
    display.innerHTML = text.split('').map(c => `<span class="char">${c}</span>`).join('');
}

// --- 游戏 1: Rain Code (雨码) ---
let rainDrops = [];
function initRain() {
    canvas.width = 600; canvas.height = 400;
    rainDrops = [];
    spawnDrop();
    animateRain();
}

function spawnDrop() {
    if(currentMode !== 'rain') return;
    const char = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    rainDrops.push({ x: Math.random() * 560 + 20, y: 0, char: char, speed: 2 });
    setTimeout(spawnDrop, 1000);
}

function animateRain() {
    if(currentMode !== 'rain') return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "24px Roboto Mono";
    ctx.fillStyle = "#e2b714";
    
    rainDrops.forEach((drop, index) => {
        drop.y += drop.speed;
        ctx.fillText(drop.char, drop.x, drop.y);
        if(drop.y > canvas.height) rainDrops.splice(index, 1);
    });
    requestAnimationFrame(animateRain);
}

// 监听键盘捕获 Rain 模式
window.addEventListener('keydown', (e) => {
    if(currentMode === 'rain') {
        const key = e.key.toUpperCase();
        const index = rainDrops.findIndex(d => d.char === key);
        if(index !== -1) rainDrops.splice(index, 1); // 击中消失
    }
});

// --- 游戏 2: Flash (闪现) ---
// 实现逻辑：每隔1秒在屏幕随机位置弹出一个大字母，必须在0.5秒内按下。
function startFlash() {
    // 逻辑类似 Rain，但只绘制一个巨大字母并计时
}

function resetGame() {
    display.innerHTML = "";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    input.value = "";
}

// 初始化
switchMode('classic');
function initClassic() {
    renderText("The quick brown fox jumps over the lazy dog.");
}
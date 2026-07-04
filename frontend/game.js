// --- Page Protection, Logout & Music ---
const protectToken = localStorage.getItem('authToken');
if (!protectToken) {
    window.location.href = 'login.html';
}

const logoutButton = document.getElementById('logoutButton');
logoutButton.addEventListener('click', () => {
    localStorage.removeItem('authToken');
    window.location.href = 'login.html';
});

const musicButton = document.getElementById('musicButton');
const backgroundMusic = document.getElementById('background-music');
let isMusicPlaying = false;

musicButton.addEventListener('click', () => {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicButton.textContent = 'Play Music';
    } else {
        backgroundMusic.play();
        musicButton.textContent = 'Mute Music';
    }
    isMusicPlaying = !isMusicPlaying;
});

// --- Game Setup ---
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('highScore');
let score = 0;
let gameOver = false;
let gameWon = false;

const CELL_SIZE = 30; // Fixed size for desktop

const maze = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

canvas.width = maze[0].length * CELL_SIZE;
canvas.height = maze.length * CELL_SIZE;

const player = { size: CELL_SIZE - 8, speed: 10 };
const enemy = { size: CELL_SIZE - 8, speed: 1.2, path: [] };
let coins = [];
let lastPathfindTime = 0;

function saveHighScore() {
  const highscore = localStorage.getItem('highscore') || 0;
  if (score > highscore) {
    localStorage.setItem('highscore', score);
    highScoreEl.textContent = score;
  }
}

function loadHighScore() {
  const highscore = localStorage.getItem('highscore') || 0;
  highScoreEl.textContent = highscore;
}

function spawnCoins(count) {
    coins = [];
    while (coins.length < count) {
        const row = Math.floor(Math.random() * maze.length);
        const col = Math.floor(Math.random() * maze[0].length);
        if (maze[row][col] === 0) {
            coins.push({
                x: col * CELL_SIZE + CELL_SIZE / 2,
                y: row * CELL_SIZE + CELL_SIZE / 2,
                size: CELL_SIZE / 3
            });
        }
    }
}

function startGame() {
    gameOver = false;
    gameWon = false;
    score = 0;
    scoreEl.textContent = score;
    player.x = CELL_SIZE + 2;
    player.y = CELL_SIZE + 2;
    enemy.x = canvas.width - CELL_SIZE * 2 + 2;
    enemy.y = canvas.height - CELL_SIZE * 2 + 2;
    spawnCoins(20);
    requestAnimationFrame(gameLoop);
}

function gameLoop(currentTime) {
    if (!gameOver && !gameWon) {
        update(currentTime);
    }
    draw();
    if (!gameOver && !gameWon) {
        requestAnimationFrame(gameLoop);
    }
}

function update(currentTime) {
    updateEnemy(currentTime);
    checkCoinCollision();
    checkEnemyCollision();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let row = 0; row < maze.length; row++) {
        for (let col = 0; col < maze[row].length; col++) {
            if (maze[row][col] === 1) {
                ctx.fillStyle = '#323296';
                ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
            }
        }
    }
    ctx.fillStyle = 'yellow';
    for (const coin of coins) {
        ctx.beginPath();
        ctx.arc(coin.x, coin.y, coin.size, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.fillStyle = 'cyan';
    ctx.fillRect(player.x, player.y, player.size, player.size);
    ctx.fillStyle = 'red';
    ctx.fillRect(enemy.x, enemy.y, enemy.size, enemy.size);

    if (gameOver || gameWon) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'white';
        ctx.font = '75px Arial';
        ctx.textAlign = 'center';
        const message = gameWon ? 'You Win!' : 'Game Over';
        ctx.fillText(message, canvas.width / 2, canvas.height / 2 - 40);
        ctx.font = '30px Arial';
        ctx.fillText('Press R to Restart', canvas.width / 2, canvas.height / 2 + 40);
    }
}

function updateEnemy(currentTime) {
    if (currentTime - lastPathfindTime > 1000) {
        lastPathfindTime = currentTime;
        const playerPos = { row: Math.floor(player.y / CELL_SIZE), col: Math.floor(player.x / CELL_SIZE) };
        const enemyPos = { row: Math.floor(enemy.y / CELL_SIZE), col: Math.floor(enemy.x / CELL_SIZE) };
        enemy.path = findPath(enemyPos, playerPos);
    }
    followPath();
}

function followPath() {
    if (enemy.path.length === 0) return;
    const nextPos = enemy.path[0];
    const targetX = nextPos.col * CELL_SIZE + (CELL_SIZE - enemy.size) / 2;
    const targetY = nextPos.row * CELL_SIZE + (CELL_SIZE - enemy.size) / 2;
    if (enemy.x < targetX) enemy.x = Math.min(enemy.x + enemy.speed, targetX);
    else if (enemy.x > targetX) enemy.x = Math.max(enemy.x - enemy.speed, targetX);
    if (enemy.y < targetY) enemy.y = Math.min(enemy.y + enemy.speed, targetY);
    else if (enemy.y > targetY) enemy.y = Math.max(enemy.y - enemy.speed, targetY);
    if (enemy.x === targetX && enemy.y === targetY) {
        enemy.path.shift();
    }
}

function findPath(start, end) {
    const queue = [[start]];
    const visited = new Set([`${start.row},${start.col}`]);
    while (queue.length > 0) {
        const path = queue.shift();
        const pos = path[path.length - 1];
        if (pos.row === end.row && pos.col === end.col) return path.slice(1);
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (const [dr, dc] of directions) {
            const newRow = pos.row + dr;
            const newCol = pos.col + dc;
            if (newRow >= 0 && newRow < maze.length && newCol >= 0 && newCol < maze[0].length &&
                maze[newRow][newCol] === 0 && !visited.has(`${newRow},${newCol}`)) {
                visited.add(`${newRow},${newCol}`);
                const newPath = [...path, { row: newRow, col: newCol }];
                queue.push(newPath);
            }
        }
    }
    return [];
}

function checkCoinCollision() {
    for (let i = coins.length - 1; i >= 0; i--) {
        const coin = coins[i];
        const dx = player.x + player.size / 2 - coin.x;
        const dy = player.y + player.size / 2 - coin.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < player.size / 2 + coin.size) {
            coins.splice(i, 1);
            score += 10;
            scoreEl.textContent = score;
            if (coins.length === 0) {
                gameWon = true;
                saveHighScore();
            }
        }
    }
}

function checkEnemyCollision() {
    // AABB collision detection
    if (player.x < enemy.x + enemy.size &&
        player.x + player.size > enemy.x &&
        player.y < enemy.y + enemy.size &&
        player.y + player.size > enemy.y) {
        gameOver = true;
        saveHighScore();
    }
}

window.addEventListener('keydown', (e) => {
    if (gameOver || gameWon) {
        if (e.key === 'r' || e.key === 'R') {
            startGame();
        }
        return;
    }
    let nextX = player.x;
    let nextY = player.y;
    switch (e.key) {
        case 'ArrowUp': nextY -= player.speed; break;
        case 'ArrowDown': nextY += player.speed; break;
        case 'ArrowLeft': nextX -= player.speed; break;
        case 'ArrowRight': nextX += player.speed; break;
    }
    if (isMoveValid(nextX, nextY)) {
        player.x = nextX;
        player.y = nextY;
    }
});

function isMoveValid(x, y) {
    if (x < 0 || y < 0 || x + player.size > canvas.width || y + player.size > canvas.height) return false;
    const topLeftCol = Math.floor(x / CELL_SIZE);
    const topLeftRow = Math.floor(y / CELL_SIZE);
    const bottomRightCol = Math.floor((x + player.size - 1) / CELL_SIZE);
    const bottomRightRow = Math.floor((y + player.size - 1) / CELL_SIZE);
    return maze[topLeftRow][topLeftCol] === 0 &&
           maze[topLeftRow][bottomRightCol] === 0 &&
           maze[bottomRightRow][topLeftCol] === 0 &&
           maze[bottomRightRow][bottomRightCol] === 0;
}

loadHighScore();
startGame();
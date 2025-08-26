const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const scoreSpan = document.getElementById("score");
const levelSpan = document.getElementById("level");
const gameOverScreen = document.getElementById("gameOverScreen");

let score = 0;
let playerX = 270;
let gameOver = false;
let itemInterval;
let speed = 5;   // velocidade inicial
let level = 1;

// Movimento teclado
function moveLeft() {
  if (playerX > 0) {
    playerX -= 40;
    updatePlayer();
  }
}
function moveRight() {
  if (playerX < 540) {
    playerX += 40;
    updatePlayer();
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") moveLeft();
  if (e.key === "ArrowRight") moveRight();
});

// Movimento com dedo/mouse
gameArea.addEventListener("mousemove", (e) => {
  if (!gameOver) {
    const rect = gameArea.getBoundingClientRect();
    playerX = e.clientX - rect.left - player.offsetWidth / 2;
    if (playerX < 0) playerX = 0;
    if (playerX > rect.width - player.offsetWidth) playerX = rect.width - player.offsetWidth;
    updatePlayer();
  }
});

gameArea.addEventListener("touchmove", (e) => {
  if (!gameOver) {
    const rect = gameArea.getBoundingClientRect();
    let touchX = e.touches[0].clientX - rect.left;
    playerX = touchX - player.offsetWidth / 2;
    if (playerX < 0) playerX = 0;
    if (playerX > rect.width - player.offsetWidth) playerX = rect.width - player.offsetWidth;
    updatePlayer();
  }
});

function updatePlayer() {
  player.style.left = playerX + "px";
}

// Criar itens mágicos caindo (👑 por exemplo)
function createMagicItem() {
  if (gameOver) return;

  const item = document.createElement("div");
  item.classList.add("rose"); // reutilizando a mesma classe
  item.textContent = "👑"; // aqui muda o ícone do item
  item.style.left = Math.floor(Math.random() * 560) + "px";
  gameArea.appendChild(item);

  let itemY = 0;
  const fall = setInterval(() => {
    if (gameOver) {
      clearInterval(fall);
      item.remove();
      return;
    }

    itemY += speed;
    item.style.top = itemY + "px";

    const playerRect = player.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();

    // Colisão
    if (
      itemRect.bottom >= playerRect.top &&
      itemRect.left >= playerRect.left &&
      itemRect.right <= playerRect.right
    ) {
      score++;
      scoreSpan.textContent = score;
      item.remove();
      clearInterval(fall);

      showFeedback("+1", playerX + 20, 420);

      // A cada 10 pontos -> sobe de fase
      if (score % 10 === 0) {
        level++;
        levelSpan.textContent = level;
        speed += 1;
      }
    }

    // Item perdido
    if (itemY > 500) {
      item.remove();
      clearInterval(fall);
      endGame();
    }
  }, 50);
}

// Feedback visual "+1"
function showFeedback(text, x, y) {
  const fb = document.createElement("div");
  fb.classList.add("feedback");
  fb.textContent = text;
  fb.style.left = x + "px";
  fb.style.top = y + "px";
  gameArea.appendChild(fb);

  setTimeout(() => fb.remove(), 1000);
}

// Iniciar o jogo
function startGame() {
  itemInterval = setInterval(() => {
    if (!gameOver) createMagicItem();
  }, 1500);
}

// Fim do jogo
function endGame() {
  gameOver = true;
  clearInterval(itemInterval);
  gameOverScreen.classList.remove("hidden");
}

// Recomeçar
function restartGame() {
  score = 0;
  level = 1;
  speed = 5;
  playerX = 270;
  gameOver = false;

  scoreSpan.textContent = score;
  levelSpan.textContent = level;
  updatePlayer();

  document.querySelectorAll(".rose").forEach(r => r.remove());
  gameOverScreen.classList.add("hidden");

  startGame();
}

startGame();

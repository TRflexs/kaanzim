const game = document.getElementById('game');
const playerPaddle = document.getElementById('playerPaddle');
const aiPaddle = document.getElementById('aiPaddle');
const ball = document.getElementById('ball');
const scoreDisplay = document.getElementById('score');

const gameWidth = game.clientWidth;
const gameHeight = game.clientHeight;

const paddleHeight = 80;
const paddleSpeed = 8;

let playerY = (gameHeight - paddleHeight) / 2;
let aiY = (gameHeight - paddleHeight) / 2;

let ballX = (gameWidth - ball.clientWidth) / 2;
let ballY = (gameHeight - ball.clientHeight) / 2;
let ballSpeedX = 5 * (Math.random() < 0.5 ? 1 : -1);
let ballSpeedY = 3 * (Math.random() < 0.5 ? 1 : -1);

let playerScore = 0;
let aiScore = 0;

const keys = {
  ArrowUp: false,
  ArrowDown: false,
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') keys.ArrowUp = true;
  if (e.key === 'ArrowDown') keys.ArrowDown = true;
});

document.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowUp') keys.ArrowUp = false;
  if (e.key === 'ArrowDown') keys.ArrowDown = false;
});

function update() {
  // Player paddle hareketi
  if (keys.ArrowUp) {
    playerY -= paddleSpeed;
    if (playerY < 0) playerY = 0;
  }
  if (keys.ArrowDown) {
    playerY += paddleSpeed;
    if (playerY > gameHeight - paddleHeight) playerY = gameHeight - paddleHeight;
  }
  playerPaddle.style.top = playerY + 'px';

  // AI paddle hareketi (basit takip)
  let aiCenter = aiY + paddleHeight / 2;
  let ballCenter = ballY + ball.clientHeight / 2;

  if (ballCenter < aiCenter - 10) {
    aiY -= paddleSpeed * 0.6;
  } else if (ballCenter > aiCenter + 10) {
    aiY += paddleSpeed * 0.6;
  }
  if (aiY < 0) aiY = 0;
  if (aiY > gameHeight - paddleHeight) aiY = gameHeight - paddleHeight;
  aiPaddle.style.top = aiY + 'px';

  // Top hareketi
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // Duvarlardan sekiyor
  if (ballY <= 0) {
    ballY = 0;
    ballSpeedY = -ballSpeedY;
  }
  if (ballY >= gameHeight - ball.clientHeight) {
    ballY = gameHeight - ball.clientHeight;
    ballSpeedY = -ballSpeedY;
  }

  // Sol raket çarpması
  if (
    ballX <= playerPaddle.offsetLeft + playerPaddle.offsetWidth &&
    ballY + ball.clientHeight >= playerY &&
    ballY <= playerY + paddleHeight
  ) {
    ballX = playerPaddle.offsetLeft + playerPaddle.offsetWidth;
    ballSpeedX = -ballSpeedX * 1.1;
    ballSpeedY *= 1.1;

    let collidePoint = (ballY + ball.clientHeight / 2) - (playerY + paddleHeight / 2);
    collidePoint = collidePoint / (paddleHeight / 2);
    ballSpeedY = collidePoint * Math.abs(ballSpeedX);
  }

  // Sağ raket çarpması
  if (
    ballX + ball.clientWidth >= aiPaddle.offsetLeft &&
    ballY + ball.clientHeight >= aiY &&
    ballY <= aiY + paddleHeight
  ) {
    ballX = aiPaddle.offsetLeft - ball.clientWidth;
    ballSpeedX = -ballSpeedX * 1.1;
    ballSpeedY *= 1.1;

    let collidePoint = (ballY + ball.clientHeight / 2) - (aiY + paddleHeight / 2);
    collidePoint = collidePoint / (paddleHeight / 2);
    ballSpeedY = collidePoint * Math.abs(ballSpeedX);
  }

  // Puanlama - top dışarı çıkarsa
  if (ballX < 0) {
    aiScore++;
    resetBall();
  }
  if (ballX > gameWidth - ball.clientWidth) {
    playerScore++;
    resetBall();
  }

  ball.style.left = ballX + 'px';
  ball.style.top = ballY + 'px';

  requestAnimationFrame(update);
}

function resetBall() {
  ballX = (gameWidth - ball.clientWidth) / 2;
  ballY = (gameHeight - ball.clientHeight) / 2;

  ballSpeedX = 5 * (Math.random() < 0.5 ? 1 : -1);
  ballSpeedY = 3 * (Math.random() < 0.5 ? 1 : -1);

  updateScore();
}

function updateScore() {
  scoreDisplay.textContent = `Sen: ${playerScore} | Rakip: ${aiScore}`;
}

update();

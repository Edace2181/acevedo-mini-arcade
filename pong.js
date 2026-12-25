const canvas = document.getElementById("pong");
const ctx = canvas.getContext("2d");

// Paddle settings
const paddleWidth = 10;
const paddleHeight = 90;

// Player paddle
let player = {
  x: 10,
  y: canvas.height / 2 - paddleHeight / 2
};

// AI paddle
let computer = {
  x: canvas.width - paddleWidth - 10,
  y: canvas.height / 2 - paddleHeight / 2
};

// Ball
let ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  radius: 7,
  speed: 5,
  velX: 5,
  velY: 3
};

// Draw rectangle
function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

// Draw circle
function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
}

// Draw middle net
function drawNet() {
  for (let i = 0; i < canvas.height; i += 30) {
    drawRect(canvas.width / 2 - 1, i, 2, 20, "#00f2ff");
  }
}

function drawEverything() {
  drawRect(0, 0, canvas.width, canvas.height, "#000");

  drawNet();

  drawRect(player.x, player.y, paddleWidth, paddleHeight, "#0f0");
  drawRect(computer.x, computer.y, paddleWidth, paddleHeight, "#0f0");

  drawCircle(ball.x, ball.y, ball.radius, "#ff0");
}

function update() {
  ball.x += ball.velX;
  ball.y += ball.velY;

  // Top & bottom bounce
  if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
    ball.velY = -ball.velY;
  }

  // AI movement
  computer.y += (ball.y - (computer.y + paddleHeight / 2)) * 0.07;
  computer.y = Math.max(0, Math.min(canvas.height-paddleHeight, computer.y));

  // ---- COLLISION FIXED FOREVER ---- //

  // PLAYER paddle collision
  if (
    ball.x - ball.radius <= player.x + paddleWidth &&
    ball.y >= player.y &&
    ball.y <= player.y + paddleHeight
  ) {
    ball.velX = Math.abs(ball.velX); // always go right
    ball.x = player.x + paddleWidth + ball.radius + 1; // PUSH OUTSIDE!
  }

  // COMPUTER paddle collision
  if (
    ball.x + ball.radius >= computer.x &&
    ball.y >= computer.y &&
    ball.y <= computer.y + paddleHeight
  ) {
    ball.velX = -Math.abs(ball.velX); // always go left
    ball.x = computer.x - ball.radius - 1; // PUSH OUTSIDE!
  }

  // Score left
  if (ball.x - ball.radius < 0) {
    resetBall();

  }

  // Score right
  if (ball.x + ball.radius > canvas.width) {
    resetBall();

  }
}

function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;

  // Start in opposite direction
  ball.velX = ball.velX > 0 ? -5 : 5;
  ball.velY = 3;
}

// Convert screen coordinates to original canvas coordinates so both
// desktop mouse movement and finger drags work at any viewport size.
function movePlayerPaddle(clientY) {
  const rect = canvas.getBoundingClientRect();
  const innerHeight = canvas.clientHeight;
  if (!innerHeight) return;
  const y = (clientY - rect.top - canvas.clientTop) * canvas.height / innerHeight;
  player.y = Math.max(0, Math.min(canvas.height - paddleHeight, y - paddleHeight / 2));
}

let activePointer = null;
canvas.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.pointerType === "mouse") return;
  activePointer = event.pointerId;
  canvas.setPointerCapture(event.pointerId);
  movePlayerPaddle(event.clientY);
});
canvas.addEventListener("pointermove", event => {
  if (event.pointerType === "mouse" || event.pointerId === activePointer) {
    movePlayerPaddle(event.clientY);
  }
});
function endPaddleDrag(event) {
  if (event.pointerId === activePointer) activePointer = null;
}
canvas.addEventListener("pointerup", endPaddleDrag);
canvas.addEventListener("pointercancel", endPaddleDrag);
canvas.addEventListener("lostpointercapture", endPaddleDrag);

function gameLoop() {
  update();
  drawEverything();
  requestAnimationFrame(gameLoop);
}

gameLoop();

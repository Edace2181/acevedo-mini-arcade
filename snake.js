const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let snake, food, dx, dy, gameLoop, speed;
let pendingDirection = null;

function initSnakeGame() {
  snake = [{x: 200, y: 200}];
  dx = 20;
  dy = 0;
  pendingDirection = null;
  food = randomFood();
  speed = 200;

  if (gameLoop) clearInterval(gameLoop);
  gameLoop = setInterval(drawSnakeGame, speed);
}

function drawSnakeGame() {
  if (pendingDirection) {
    [dx, dy] = pendingDirection;
    pendingDirection = null;
  }
  ctx.fillStyle = "#000";
  ctx.fillRect(0,0,400,400);

  for(let x=0;x<400;x+=20)for(let y=0;y<400;y+=20){ctx.fillStyle=((x+y)/20)%2?'#142c24':'#19382b';ctx.fillRect(x,y,20,20);}
  snake.forEach((part,i)=>{
    const x=part.x,y=part.y;
    ctx.fillStyle='#173c20';ctx.fillRect(x+1,y+1,18,18);
    ctx.fillStyle=i===0?'#86d94b':'#4ba83c';ctx.fillRect(x+3,y+3,14,14);
    ctx.fillStyle='#a7e66a';ctx.fillRect(x+4,y+4,10,3);
    if(i===0){ctx.save();ctx.translate(x+10,y+10);ctx.rotate(Math.atan2(dy,dx));ctx.fillStyle='#fffbe1';ctx.fillRect(2,-6,5,4);ctx.fillRect(2,2,5,4);ctx.fillStyle='#17251a';ctx.fillRect(5,-5,2,2);ctx.fillRect(5,3,2,2);ctx.restore();}
    else if(i===snake.length-1){ctx.fillStyle='#173c20';ctx.fillRect(x+1,y+1,3,3);ctx.fillRect(x+16,y+16,3,3);}
  });
  const sprites=[['..gg....','...g....','.rrrrrr.','rrrrrrrr','rprrrrrr','rrrrrrrr','.rrrrrr.','..r..r..'],['...gg...','..gggg..','.rrrrrr.','rryrryrr','.rrrrrr.','.ryrry..','..rrrr..','...rr...'],['....gg..','...g.g..','..g..g..','.rr..rr.','rrrrrrrr','rprrprrr','.rr..rr.','........'],['....gg..','...g....','..oooo..','.oooooo.','oopo ooo'.replace(' ', 'o'),'oooooooo','.oooooo.','..oooo..']];
  const colors={g:'#76c94a',r:'#e83b4d',p:'#ffb6a1',y:'#ffe08a',o:'#ff9c28'};
  sprites[food.kind||0].forEach((row,j)=>[...row].forEach((c,i)=>{if(colors[c]){ctx.fillStyle=colors[c];ctx.fillRect(food.x+2+i*2,food.y+2+j*2,2,2);}}));

  let head = {x: snake[0].x + dx, y: snake[0].y + dy};

  // Collision
  if (head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400 ||
      snake.some(p => p.x === head.x && p.y === head.y)) {
    // No shared XP system in the original archive.
    initSnakeGame();
    return;
  }

  snake.unshift(head);

  // Eat food
  if (head.x === food.x && head.y === food.y) {
    // No shared XP system in the original archive.
    food = randomFood();
    speed = Math.max(80, speed - 10);
    clearInterval(gameLoop);
    gameLoop = setInterval(drawSnakeGame, speed);
  } else {
    snake.pop();
  }
}

function randomFood() {
  const free = [];
  for (let x=0; x<400; x+=20) for(let y=0; y<400; y+=20) {
    if (!snake?.some(p => p.x===x && p.y===y)) free.push({x,y});
  }
  return {...(free[Math.floor(Math.random()*free.length)] || {x:0,y:0}),kind:Math.floor(Math.random()*4)};
}

// Keyboard and touch use one direction queue. Validate against the
// last actual movement so two taps between ticks cannot reverse the snake.
function queueSnakeDirection(key) {
  if (key === "ArrowUp" && dy === 0) pendingDirection = [0, -20];
  if (key === "ArrowDown" && dy === 0) pendingDirection = [0, 20];
  if (key === "ArrowLeft" && dx === 0) pendingDirection = [-20, 0];
  if (key === "ArrowRight" && dx === 0) pendingDirection = [20, 0];
}

document.addEventListener("keydown", e => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    queueSnakeDirection(e.key);
  }
});

document.querySelectorAll(".snake-touch-controls [data-direction]").forEach(button => {
  button.addEventListener("pointerdown", e => {
    if (e.isPrimary && (e.pointerType !== "mouse" || e.button === 0)) {
      e.preventDefault();
      queueSnakeDirection(button.dataset.direction);
    }
  });
  // Keep keyboard and assistive-technology activation accessible.
  button.addEventListener("click", e => {
    if (e.detail === 0) queueSnakeDirection(button.dataset.direction);
  });
});

function resetSnakeGame() {
  initSnakeGame();
}

initSnakeGame();

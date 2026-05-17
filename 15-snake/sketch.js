// =============================================================
//  Snake — p5.js Tutorial (第15章)
//  著者: 河合 勝彦 (Katsuhiko Kawai)
//  参考: Nokia (1997) Snake; The Coding Train #3 Snake.
// =============================================================

const CELL = 20;
const COLS = 30;
const ROWS = 20;

let snake;
let food;
let dir;
let nextDir;
let score;
let gameState;

function setup() {
  createCanvas(COLS * CELL, ROWS * CELL);
  frameRate(10);
  resetGame();
}

function resetGame() {
  snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  dir     = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  spawnFood();
  score = 0;
  gameState = 'play';
}

function spawnFood() {
  while (true) {
    const f = { x: floor(random(COLS)), y: floor(random(ROWS)) };
    if (!snake.some(s => s.x === f.x && s.y === f.y)) { food = f; return; }
  }
}

function keyPressed() {
  if (gameState === 'over') { if (key === ' ') resetGame(); return; }
  if (keyCode === LEFT_ARROW  && dir.x !==  1) nextDir = { x: -1, y: 0 };
  if (keyCode === RIGHT_ARROW && dir.x !== -1) nextDir = { x:  1, y: 0 };
  if (keyCode === UP_ARROW    && dir.y !==  1) nextDir = { x: 0, y: -1 };
  if (keyCode === DOWN_ARROW  && dir.y !== -1) nextDir = { x: 0, y:  1 };
}

function draw() {
  background(20);

  if (gameState === 'play') {
    dir = nextDir;
    const head = snake[0];
    const newHead = { x: head.x + dir.x, y: head.y + dir.y };

    if (newHead.x < 0 || newHead.x >= COLS ||
        newHead.y < 0 || newHead.y >= ROWS) {
      gameState = 'over';
    } else if (snake.some(s => s.x === newHead.x && s.y === newHead.y)) {
      gameState = 'over';
    } else {
      snake.unshift(newHead);
      if (newHead.x === food.x && newHead.y === food.y) {
        score++;
        spawnFood();
      } else {
        snake.pop();
      }
    }
  }

  noStroke();
  fill(255, 80, 80);
  rect(food.x * CELL, food.y * CELL, CELL, CELL, 4);

  for (let i = 0; i < snake.length; i++) {
    fill(i === 0 ? color(120, 220, 120) : color(80, 180, 80));
    rect(snake[i].x * CELL, snake[i].y * CELL, CELL - 1, CELL - 1, 3);
  }

  fill(255); textSize(16); textAlign(LEFT, TOP);
  text('SCORE: ' + score, 8, 8);

  if (gameState === 'over') {
    fill(0, 180);
    rectMode(CORNER);
    rect(0, 0, width, height);
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(40);
    text('GAME OVER', width / 2, height / 2 - 20);
    textSize(16);
    text('SPACE で再スタート', width / 2, height / 2 + 30);
  }
}

// =============================================================
//  Breakout — p5.js Tutorial (第16章)
//  著者: 河合 勝彦 (Katsuhiko Kawai)
//  参考: Bushnell & Bristow (1976) Breakout, Atari Inc.
//        MDN ``2D breakout game with pure JavaScript''
// =============================================================

class Paddle {
  constructor() {
    this.w = 100; this.h = 14;
    this.x = width / 2; this.y = height - 40;
    this.speed = 8;
  }
  update() {
    if (keyIsDown(LEFT_ARROW))  this.x -= this.speed;
    if (keyIsDown(RIGHT_ARROW)) this.x += this.speed;
    this.x = constrain(this.x, this.w / 2, width - this.w / 2);
  }
  display() {
    fill(220); noStroke();
    rectMode(CENTER);
    rect(this.x, this.y, this.w, this.h, 6);
  }
}

class Ball {
  constructor() { this.reset(); }
  reset() {
    this.x = width / 2; this.y = height - 80;
    const a = random(-PI / 3, -PI * 2 / 3);
    this.vx = 5 * cos(a); this.vy = 5 * sin(a);
    this.r = 8;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < this.r || this.x > width - this.r) {
      this.vx *= -1;
      this.x = constrain(this.x, this.r, width - this.r);
    }
    if (this.y < this.r) { this.vy *= -1; this.y = this.r; }
  }
  display() {
    fill(255, 220, 80); noStroke();
    ellipse(this.x, this.y, this.r * 2);
  }
}

class Brick {
  constructor(x, y, w, h, hp = 1) {
    this.x = x; this.y = y; this.w = w; this.h = h;
    this.hp = hp; this.initialHp = hp; this.alive = true;
  }
  hit() { this.hp--; if (this.hp <= 0) this.alive = false; }
  display() {
    if (!this.alive) return;
    const palette = [
      color(255,100,100), color(255,180,80), color(255,230,80),
      color(120,220,100), color(80,180,255)
    ];
    fill(palette[this.initialHp % palette.length]);
    stroke(0); strokeWeight(1);
    rectMode(CORNER);
    rect(this.x, this.y, this.w, this.h, 4);
  }
}

let paddle, ball, bricks;
let score, lives, level, state;

function setup() {
  createCanvas(640, 480);
  newGame();
}

function newGame() {
  score = 0; lives = 3; level = 1; state = 'play';
  paddle = new Paddle(); ball = new Ball();
  buildBricks();
}

function buildBricks() {
  bricks = [];
  const cols = 10, rows = 5 + min(level - 1, 4);
  const margin = 40;
  const w = (width - margin * 2) / cols - 4;
  const h = 22;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = margin + c * (w + 4);
      const y = 60 + r * (h + 4);
      const hp = 1 + floor((rows - 1 - r) / 2);
      bricks.push(new Brick(x, y, w, h, hp));
    }
  }
}

function collideBallBrick(ball, brick) {
  if (!brick.alive) return false;
  const closestX = constrain(ball.x, brick.x, brick.x + brick.w);
  const closestY = constrain(ball.y, brick.y, brick.y + brick.h);
  const dx = ball.x - closestX;
  const dy = ball.y - closestY;
  if (dx * dx + dy * dy < ball.r * ball.r) {
    if (abs(dx) > abs(dy)) ball.vx *= -1;
    else                   ball.vy *= -1;
    brick.hit();
    return true;
  }
  return false;
}

function collideBallPaddle(ball, paddle) {
  const halfW = paddle.w / 2;
  if (abs(ball.x - paddle.x) < halfW + ball.r &&
      abs(ball.y - paddle.y) < paddle.h / 2 + ball.r &&
      ball.vy > 0) {
    const offset = (ball.x - paddle.x) / halfW;
    const speed = sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
    const a = -PI / 2 + offset * (PI / 3);
    ball.vx = speed * cos(a);
    ball.vy = speed * sin(a);
    ball.y = paddle.y - paddle.h / 2 - ball.r - 1;
  }
}

function draw() {
  background(20);
  drawHUD();

  if (state === 'play') {
    paddle.update();
    ball.update();
    collideBallPaddle(ball, paddle);
    for (const b of bricks) {
      if (collideBallBrick(ball, b)) { score += b.initialHp * 10; break; }
    }
    if (ball.y > height) {
      lives--;
      if (lives <= 0) state = 'over';
      else            ball.reset();
    }
    if (bricks.every(b => !b.alive)) { level++; state = 'cleared'; }
  }

  paddle.display();
  ball.display();
  for (const b of bricks) b.display();

  if (state === 'over')    overlay('GAME OVER', 'SPACE で最初から');
  if (state === 'cleared') overlay('STAGE CLEAR!', 'SPACE で次のステージへ');
}

function drawHUD() {
  noStroke(); fill(255); textSize(16); textAlign(LEFT, TOP);
  text(`SCORE: ${score}`, 12, 8);
  text(`LIVES: ${lives}`, 140, 8);
  text(`LEVEL: ${level}`, 240, 8);
}

function overlay(t1, t2) {
  fill(0, 180); rectMode(CORNER);
  rect(0, 0, width, height);
  fill(255); textAlign(CENTER, CENTER);
  textSize(40); text(t1, width / 2, height / 2 - 20);
  textSize(16); text(t2, width / 2, height / 2 + 30);
}

function keyPressed() {
  if (key === ' ') {
    if (state === 'over')      newGame();
    if (state === 'cleared') { buildBricks(); ball.reset(); state = 'play'; }
  }
}

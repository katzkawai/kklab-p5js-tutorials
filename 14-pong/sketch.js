// =============================================================
//  Pong  — p5.js Tutorial (第14章)
//  著者: 河合 勝彦 (Katsuhiko Kawai)
//  参考: Bushnell & Alcorn (1972) Pong, Atari Inc.
// =============================================================

class Paddle {
  constructor(x) {
    this.x = x;
    this.y = height / 2;
    this.w = 14;
    this.h = 90;
    this.speed = 7;
    this.score = 0;
  }

  moveUp()   { this.y = max(this.h / 2, this.y - this.speed); }
  moveDown() { this.y = min(height - this.h / 2, this.y + this.speed); }

  follow(targetY) {
    if (targetY < this.y - 8) this.moveUp();
    else if (targetY > this.y + 8) this.moveDown();
  }

  display() {
    fill(255); noStroke();
    rectMode(CENTER);
    rect(this.x, this.y, this.w, this.h, 4);
  }
}

class Ball {
  constructor() { this.reset(1); }

  reset(direction) {
    this.x = width / 2;
    this.y = height / 2;
    const angle = random(-PI / 4, PI / 4);
    const speed = 6;
    this.vx = direction * speed * cos(angle);
    this.vy = speed * sin(angle);
    this.r = 8;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.y - this.r < 0 || this.y + this.r > height) {
      this.vy *= -1;
      this.y = constrain(this.y, this.r, height - this.r);
    }
  }

  bounceOff(paddle) {
    const halfW = paddle.w / 2;
    const halfH = paddle.h / 2;
    const dx = this.x - paddle.x;
    const dy = this.y - paddle.y;
    if (abs(dx) < halfW + this.r && abs(dy) < halfH + this.r) {
      this.vx *= -1.05;
      const offset = (this.y - paddle.y) / halfH;
      this.vy = 6 * offset;
      this.x = paddle.x + (dx < 0 ? -1 : 1) * (halfW + this.r);
    }
  }

  display() {
    fill(255); noStroke();
    ellipse(this.x, this.y, this.r * 2);
  }
}

let left, right, ball;
let gameState = 'play';
const WIN_SCORE = 7;

function setup() {
  createCanvas(800, 500);
  left  = new Paddle(30);
  right = new Paddle(width - 30);
  ball  = new Ball();
}

function draw() {
  background(20);
  drawNet();
  drawScore();

  if (gameState === 'play') {
    if (keyIsDown(87) /* W */) left.moveUp();
    if (keyIsDown(83) /* S */) left.moveDown();
    if (keyIsDown(UP_ARROW))   right.moveUp();
    if (keyIsDown(DOWN_ARROW)) right.moveDown();

    ball.update();
    ball.bounceOff(left);
    ball.bounceOff(right);

    if (ball.x < 0)     { right.score++; ball.reset( 1); }
    if (ball.x > width) { left.score++;  ball.reset(-1); }

    if (left.score >= WIN_SCORE || right.score >= WIN_SCORE) {
      gameState = 'over';
    }
  } else {
    textAlign(CENTER, CENTER);
    fill(255); textSize(36);
    const winner = left.score > right.score ? 'LEFT' : 'RIGHT';
    text(winner + ' WINS!', width / 2, height / 2);
    textSize(16);
    text('SPACE キーで再開', width / 2, height / 2 + 40);
  }

  left.display();
  right.display();
  ball.display();
}

function drawNet() {
  stroke(255); strokeWeight(2);
  drawingContext.setLineDash([8, 12]);
  line(width / 2, 0, width / 2, height);
  drawingContext.setLineDash([]);
}

function drawScore() {
  noStroke(); fill(255);
  textAlign(CENTER, TOP);
  textSize(36);
  text(left.score,  width / 2 - 50, 20);
  text(right.score, width / 2 + 50, 20);
}

function keyPressed() {
  if (gameState === 'over' && key === ' ') {
    left.score = right.score = 0;
    ball.reset(random([-1, 1]));
    gameState = 'play';
  }
}

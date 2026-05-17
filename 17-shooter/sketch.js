// =============================================================
//  Space Shooter — p5.js Tutorial (第17章)
//  著者: 河合 勝彦 (Katsuhiko Kawai)
//  参考: 西角友宏 (1978) Space Invaders, タイトー
// =============================================================

class Bullet {
  constructor(x, y, vy, color = '#ffe66d', friendly = true) {
    this.x = x; this.y = y; this.vy = vy; this.r = 4;
    this.color = color; this.friendly = friendly; this.alive = true;
  }
  update() {
    this.y += this.vy;
    if (this.y < -10 || this.y > height + 10) this.alive = false;
  }
  display() {
    noStroke(); fill(this.color);
    ellipse(this.x, this.y, this.r * 2);
  }
  hits(target) {
    return dist(this.x, this.y, target.x, target.y) < this.r + target.r;
  }
}

class Player {
  constructor() {
    this.x = width / 2; this.y = height - 60;
    this.r = 16; this.speed = 6; this.cool = 0;
  }
  update() {
    if (keyIsDown(LEFT_ARROW))  this.x -= this.speed;
    if (keyIsDown(RIGHT_ARROW)) this.x += this.speed;
    this.x = constrain(this.x, this.r, width - this.r);
    if (this.cool > 0) this.cool--;
  }
  shoot() {
    if (this.cool > 0) return null;
    this.cool = 8;
    return new Bullet(this.x, this.y - 20, -8, '#ffe66d', true);
  }
  display() {
    fill(120, 230, 180); stroke(0);
    triangle(this.x, this.y - 18,
             this.x - 14, this.y + 14,
             this.x + 14, this.y + 14);
    fill(255, 100 + random(155), 0);
    ellipse(this.x, this.y + 18, 6 + random(4));
  }
}

class Enemy {
  constructor(x, y) {
    this.x = x; this.y = y; this.r = 14;
    this.vy = 0.6 + random(0.3);
    this.vx = sin(random(TWO_PI)) * 0.7;
    this.alive = true; this.shotChance = 0.003;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < this.r || this.x > width - this.r) this.vx *= -1;
  }
  maybeShoot() {
    if (random() < this.shotChance)
      return new Bullet(this.x, this.y + 18, 4, '#ff6b6b', false);
    return null;
  }
  display() {
    fill(255, 90, 110); stroke(80);
    ellipse(this.x, this.y, this.r * 2, this.r * 1.4);
    fill(255);
    ellipse(this.x - 5, this.y - 2, 4);
    ellipse(this.x + 5, this.y - 2, 4);
  }
}

class Star {
  constructor() {
    this.x = random(width); this.y = random(height);
    this.r = random(0.5, 2); this.vy = this.r * 1.2;
  }
  update() {
    this.y += this.vy;
    if (this.y > height) { this.y = 0; this.x = random(width); }
  }
  display() { noStroke(); fill(255, 180); ellipse(this.x, this.y, this.r * 2); }
}

let player, enemies, bullets, stars;
let score, wave, state;

function setup() {
  createCanvas(480, 640);
  resetGame();
}

function resetGame() {
  player  = new Player();
  enemies = [];
  bullets = [];
  stars   = Array.from({ length: 80 }, () => new Star());
  score = 0; wave = 1;
  spawnWave();
  state = 'play';
}

function spawnWave() {
  const cols = 8;
  const rows = min(2 + wave, 5);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      enemies.push(new Enemy(40 + c * 56, -20 - r * 36));
    }
  }
}

function draw() {
  background(8, 10, 28);
  for (const s of stars) { s.update(); s.display(); }

  if (state !== 'play') {
    overlay(state === 'over' ? 'GAME OVER' : 'YOU WIN!',
            'SPACE で再スタート');
    return;
  }

  if (keyIsDown(32)) {
    const b = player.shoot(); if (b) bullets.push(b);
  }

  player.update();
  for (const e of enemies) {
    e.update();
    const b = e.maybeShoot(); if (b) bullets.push(b);
    if (e.y > height) state = 'over';
  }
  for (const b of bullets) b.update();

  for (const b of bullets) {
    if (!b.alive) continue;
    if (b.friendly) {
      for (const e of enemies) {
        if (e.alive && b.hits(e)) {
          e.alive = false; b.alive = false;
          score += 100; break;
        }
      }
    } else {
      if (b.hits(player)) { b.alive = false; state = 'over'; }
    }
  }

  enemies = enemies.filter(e => e.alive);
  bullets = bullets.filter(b => b.alive);

  if (enemies.length === 0) {
    wave++;
    if (wave > 5) state = 'win';
    else          spawnWave();
  }

  for (const b of bullets) b.display();
  for (const e of enemies) e.display();
  player.display();

  noStroke(); fill(255); textSize(16); textAlign(LEFT, TOP);
  text(`SCORE: ${score}`, 10, 8);
  text(`WAVE: ${wave}`, 120, 8);
}

function overlay(t1, t2) {
  fill(0, 180); rectMode(CORNER); rect(0, 0, width, height);
  fill(255); textAlign(CENTER, CENTER);
  textSize(40); text(t1, width / 2, height / 2 - 20);
  textSize(16); text(t2, width / 2, height / 2 + 30);
}

function keyPressed() {
  if (state !== 'play' && key === ' ') resetGame();
}

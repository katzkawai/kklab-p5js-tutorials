// =============================================================
//  Falling Puzzle — p5.js Tutorial (第18章)
//  著者: 河合 勝彦 (Katsuhiko Kawai)
//  参考: Pajitnov, A. (1984) Tetris (互換実装)
//        Tetris Guideline (https://tetris.wiki/Tetris_Guideline)
// =============================================================

const SHAPES = {
  I: { cells: [[0,1],[1,1],[2,1],[3,1]], color: '#00cdd6' },
  O: { cells: [[1,0],[2,0],[1,1],[2,1]], color: '#f7d039' },
  T: { cells: [[1,0],[0,1],[1,1],[2,1]], color: '#a55dd6' },
  S: { cells: [[1,0],[2,0],[0,1],[1,1]], color: '#5acd5a' },
  Z: { cells: [[0,0],[1,0],[1,1],[2,1]], color: '#e55353' },
  J: { cells: [[0,0],[0,1],[1,1],[2,1]], color: '#3068d6' },
  L: { cells: [[2,0],[0,1],[1,1],[2,1]], color: '#e58a39' }
};

class Piece {
  constructor(type) {
    this.type = type;
    this.shape = SHAPES[type].cells.map(c => [...c]);
    this.color = SHAPES[type].color;
    this.x = 3; this.y = -1;
  }
  rotated() {
    return this.shape.map(([x, y]) => [3 - y, x]);
  }
  occupies(offX = 0, offY = 0, customShape = null) {
    const cells = customShape || this.shape;
    return cells.map(([dx, dy]) => [this.x + dx + offX, this.y + dy + offY]);
  }
}

class Board {
  constructor(cols, rows) {
    this.cols = cols; this.rows = rows;
    this.grid = Array.from({ length: rows }, () => Array(cols).fill(null));
  }
  inside(x, y) { return x >= 0 && x < this.cols && y < this.rows; }
  occupied(x, y) {
    if (!this.inside(x, y)) return false;
    if (y < 0) return false;
    return this.grid[y][x] !== null;
  }
  collides(cells) {
    for (const [x, y] of cells) {
      if (!this.inside(x, y)) return true;
      if (this.occupied(x, y)) return true;
    }
    return false;
  }
  merge(piece) {
    for (const [x, y] of piece.occupies())
      if (y >= 0) this.grid[y][x] = piece.color;
  }
  clearLines() {
    let n = 0;
    for (let y = this.rows - 1; y >= 0; y--) {
      if (this.grid[y].every(c => c !== null)) {
        this.grid.splice(y, 1);
        this.grid.unshift(Array(this.cols).fill(null));
        n++; y++;
      }
    }
    return n;
  }
}

const COLS = 10, ROWS = 20, CELL = 28;

let board, current, next, score, lines, level;
let dropTimer = 0;
let state = 'play';

function setup() {
  createCanvas(COLS * CELL + 200, ROWS * CELL + 40);
  reset();
}

function reset() {
  board   = new Board(COLS, ROWS);
  current = randomPiece();
  next    = randomPiece();
  score = 0; lines = 0; level = 1;
  state = 'play'; dropTimer = 0;
}

function randomPiece() {
  const types = Object.keys(SHAPES);
  return new Piece(random(types));
}

function dropInterval() { return max(60 - (level - 1) * 5, 5); }

function tryMove(dx, dy) {
  if (board.collides(current.occupies(dx, dy))) return false;
  current.x += dx; current.y += dy;
  return true;
}

function tryRotate() {
  const cand = current.rotated();
  const cells = cand.map(([dx, dy]) => [current.x + dx, current.y + dy]);
  if (!board.collides(cells)) { current.shape = cand; return true; }
  for (const k of [-1, 1, -2, 2]) {
    const c2 = cand.map(([dx, dy]) => [current.x + k + dx, current.y + dy]);
    if (!board.collides(c2)) { current.x += k; current.shape = cand; return true; }
  }
  return false;
}

function lockPiece() {
  board.merge(current);
  const cleared = board.clearLines();
  if (cleared > 0) {
    lines += cleared;
    score += [0, 40, 100, 300, 1200][cleared] * level;
    level  = 1 + floor(lines / 10);
  }
  current = next;
  next = randomPiece();
  if (board.collides(current.occupies())) state = 'over';
}

function hardDrop() {
  while (tryMove(0, 1)) score += 2;
  lockPiece();
}

function draw() {
  background(20);
  drawBoard();
  drawHUD();
  if (state === 'play') {
    dropTimer++;
    if (dropTimer >= dropInterval()) {
      dropTimer = 0;
      if (!tryMove(0, 1)) lockPiece();
    }
  } else if (state === 'over') {
    overlay('GAME OVER', 'SPACE で再スタート');
  }
}

function drawBoard() {
  stroke(120); noFill();
  rect(0, 0, COLS * CELL, ROWS * CELL);
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const c = board.grid[y][x];
      if (c) drawCell(x, y, c);
    }
  }
  for (const [x, y] of current.occupies())
    if (y >= 0) drawCell(x, y, current.color);
}

function drawCell(x, y, c) {
  noStroke(); fill(c);
  rect(x * CELL + 2, y * CELL + 2, CELL - 4, CELL - 4, 4);
}

function drawHUD() {
  push();
  translate(COLS * CELL + 16, 16);
  noStroke(); fill(255); textSize(16); textAlign(LEFT, TOP);
  text(`SCORE: ${score}`, 0, 0);
  text(`LINES: ${lines}`, 0, 26);
  text(`LEVEL: ${level}`, 0, 52);
  text(`NEXT:`, 0, 96);
  for (const [dx, dy] of next.shape) {
    fill(next.color); noStroke();
    rect(dx * 18, 120 + dy * 18, 16, 16, 3);
  }
  pop();
}

function overlay(t1, t2) {
  fill(0, 180); rectMode(CORNER);
  rect(0, 0, width, height);
  fill(255); textAlign(CENTER, CENTER);
  textSize(36); text(t1, width / 2, height / 2 - 20);
  textSize(14); text(t2, width / 2, height / 2 + 24);
}

function keyPressed() {
  if (state === 'over') { if (key === ' ') reset(); return; }
  if (keyCode === LEFT_ARROW)  tryMove(-1, 0);
  if (keyCode === RIGHT_ARROW) tryMove( 1, 0);
  if (keyCode === DOWN_ARROW)  { if (tryMove(0, 1)) score += 1; }
  if (keyCode === UP_ARROW)    tryRotate();
  if (key === ' ')             hardDrop();
}

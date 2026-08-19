// Maze generation and rendering
class Maze {
  constructor(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.cellSize = 24;
    // 1 = wall, 0 = dot, 2 = empty path, 3 = power pellet
    this.layout = [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,0,1],
      [1,3,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,3,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,0,1],
      [1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1],
      [1,1,1,1,0,1,1,1,2,1,2,1,1,1,0,1,1,1,1],
      [2,2,2,1,0,1,2,2,2,2,2,2,2,1,0,1,2,2,2],
      [1,1,1,1,0,1,2,1,1,2,1,1,2,1,0,1,1,1,1],
      [2,2,2,2,0,2,2,1,2,2,2,1,2,2,0,2,2,2,2],
      [1,1,1,1,0,1,2,1,1,1,1,1,2,1,0,1,1,1,1],
      [2,2,2,1,0,1,2,2,2,2,2,2,2,1,0,1,2,2,2],
      [1,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,0,1],
      [1,3,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,3,1],
      [1,1,0,1,0,1,0,1,1,1,1,1,0,1,0,1,0,1,1],
      [1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1],
      [1,0,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ];
    this.dotsRemaining = 0;
    this.resetDots();
  }

  resetDots() {
    this.dotsRemaining = 0;
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.layout[r][c] === 0 || this.layout[r][c] === 3) {
          this.dotsRemaining++;
        }
      }
    }
  }

  isWall(row, col) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) return true;
    return this.layout[row][col] === 1;
  }

  getCell(row, col) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) return 1;
    return this.layout[row][col];
  }

  setCell(row, col, val) {
    this.layout[row][col] = val;
  }

  draw(ctx, pacman, ghosts) {
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const cell = this.layout[r][c];
        const x = c * this.cellSize;
        const y = r * this.cellSize;

        if (cell === 1) {
          ctx.fillStyle = '#1a1aff';
          ctx.fillRect(x, y, this.cellSize, this.cellSize);
          ctx.fillStyle = '#0000aa';
          ctx.fillRect(x + 2, y + 2, this.cellSize - 4, this.cellSize - 4);
        } else if (cell === 0) {
          // draw dot
          ctx.fillStyle = '#ffb8ae';
          ctx.beginPath();
          ctx.arc(x + this.cellSize / 2, y + this.cellSize / 2, 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (cell === 3) {
          // power pellet - pulsing
          const pulse = 4 + Math.sin(Date.now() / 200) * 2;
          ctx.fillStyle = '#ffb8ae';
          ctx.beginPath();
          ctx.arc(x + this.cellSize / 2, y + this.cellSize / 2, pulse, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  isClear(row, col) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) return false;
    const cell = this.getCell(row, col);
    return cell === 0 || cell === 2 || cell === 3;
  }
}

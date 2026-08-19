// Maze generation — fixed-width maze with walls, dots, and power pellets
class Maze {
  constructor(cols, rows) {
    this.cols = cols;
    this.rows = rows;
    this.cellSize = 16;
    // 0=empty, 1=wall, 2=dot, 3=power pellet, 4=ghost house
    this.grid = [];
    this.generate();
  }

  generate() {
    for (let r = 0; r < this.rows; r++) {
      const row = [];
      for (let c = 0; c < this.cols; c++) {
        if (r === 0 || r === this.rows - 1 || c === 0 || c === this.cols - 1) {
          row.push(1); // border walls
        } else {
          // Seed-based pattern for a solvable maze
          const seed = (r * 31 + c * 17) % 10;
          if (seed < 2 && r > 1 && r < this.rows - 2 && c > 1 && c < this.cols - 2) {
            row.push(1); // occasional wall
          } else {
            row.push(2); // dot
          }
        }
      }
      this.grid.push(row);
    }

    // Clear spawn area for player and ghost house
    const midR = Math.floor(this.rows / 2);
    const midC = Math.floor(this.cols / 2);
    for (let r = midR - 2; r <= midR + 2; r++) {
      for (let c = midC - 2; c <= midC + 2; c++) {
        if (r > 0 && r < this.rows - 1 && c > 0 && c < this.cols - 1) {
          this.grid[r][c] = 0; // clear walls around center
        }
      }
    }

    // Place power pellets in corners
    const corners = [
      [1, 1], [1, this.cols - 2],
      [this.rows - 2, 1], [this.rows - 2, this.cols - 2]
    ];
    corners.forEach(([r, c]) => {
      if (r < this.rows && c < this.cols) {
        this.grid[r][c] = 3; // power pellet
      }
    });

    this.dotsRemaining = this.countDots();
  }

  countDots() {
    let count = 0;
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        if (this.grid[r][c] === 2 || this.grid[r][c] === 3) count++;
      }
    }
    return count;
  }

  getCell(r, c) {
    if (r < 0 || r >= this.rows || c < 0 || c >= this.cols) return 1;
    return this.grid[r][c];
  }

  setCell(r, c, val) {
    if (r >= 0 && r < this.rows && c >= 0 && c < this.cols) {
      this.grid[r][c] = val;
    }
  }

  isWall(r, c) {
    return this.getCell(r, c) === 1;
  }
}

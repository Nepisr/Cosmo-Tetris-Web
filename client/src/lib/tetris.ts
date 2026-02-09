export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const CELL_SIZE = 30;

export type CellColor = string | null;
export type Board = CellColor[][];

export interface Position {
  x: number;
  y: number;
}

export interface Tetromino {
  shape: number[][];
  color: string;
  glowColor: string;
  name: string;
}

export const TETROMINOES: Record<string, Tetromino> = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: "#00f0f0",
    glowColor: "#00f0f080",
    name: "I",
  },
  O: {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: "#f0f000",
    glowColor: "#f0f00080",
    name: "O",
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#a000f0",
    glowColor: "#a000f080",
    name: "T",
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    color: "#00f000",
    glowColor: "#00f00080",
    name: "S",
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    color: "#f00000",
    glowColor: "#f0000080",
    name: "Z",
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#0000f0",
    glowColor: "#0000f080",
    name: "J",
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: "#f0a000",
    glowColor: "#f0a00080",
    name: "L",
  },
};

const PIECE_KEYS = Object.keys(TETROMINOES);

export type Difficulty = "space_cadet" | "ranger" | "galaxy_commander";

export const DIFFICULTY_CONFIG: Record<Difficulty, { label: string; speedMultiplier: number; description: string }> = {
  space_cadet: { label: "Space Cadet", speedMultiplier: 0.5, description: "Relaxed pace for beginners" },
  ranger: { label: "Ranger", speedMultiplier: 1.0, description: "Standard classic speed" },
  galaxy_commander: { label: "Galaxy Commander", speedMultiplier: 2.0, description: "Intense speed for veterans" },
};

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_HEIGHT }, () =>
    Array.from({ length: BOARD_WIDTH }, () => null)
  );
}

export function getRandomPiece(): string {
  return PIECE_KEYS[Math.floor(Math.random() * PIECE_KEYS.length)];
}

export function generateBag(): string[] {
  const bag = [...PIECE_KEYS];
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}

export function rotateMatrix(matrix: number[][]): number[][] {
  const n = matrix.length;
  const rotated: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      rotated[c][n - 1 - r] = matrix[r][c];
    }
  }
  return rotated;
}

export function isValidPosition(
  board: Board,
  shape: number[][],
  pos: Position
): boolean {
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c]) {
        const newX = pos.x + c;
        const newY = pos.y + r;
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) return false;
        if (newY >= 0 && board[newY][newX] !== null) return false;
      }
    }
  }
  return true;
}

export function getGhostPosition(
  board: Board,
  shape: number[][],
  pos: Position
): Position {
  let ghostY = pos.y;
  while (isValidPosition(board, shape, { x: pos.x, y: ghostY + 1 })) {
    ghostY++;
  }
  return { x: pos.x, y: ghostY };
}

export function placePiece(
  board: Board,
  shape: number[][],
  pos: Position,
  color: string
): Board {
  const newBoard = board.map((row) => [...row]);
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c]) {
        const y = pos.y + r;
        const x = pos.x + c;
        if (y >= 0 && y < BOARD_HEIGHT && x >= 0 && x < BOARD_WIDTH) {
          newBoard[y][x] = color;
        }
      }
    }
  }
  return newBoard;
}

export function clearLines(board: Board): { newBoard: Board; linesCleared: number; clearedRows: number[] } {
  const clearedRows: number[] = [];
  const newBoard = board.filter((row, idx) => {
    const full = row.every((cell) => cell !== null);
    if (full) clearedRows.push(idx);
    return !full;
  });
  const linesCleared = BOARD_HEIGHT - newBoard.length;
  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(null));
  }
  return { newBoard, linesCleared, clearedRows };
}

export function calculateScore(linesCleared: number, level: number): number {
  const points: Record<number, number> = { 1: 100, 2: 300, 3: 500, 4: 800 };
  return (points[linesCleared] || 0) * level;
}

export function getLevel(totalLines: number): number {
  return Math.floor(totalLines / 10) + 1;
}

export function getDropInterval(level: number, difficulty: Difficulty): number {
  const baseSpeed = Math.max(100, 1000 - (level - 1) * 50);
  return baseSpeed / DIFFICULTY_CONFIG[difficulty].speedMultiplier;
}

export function getSpawnPosition(shape: number[][]): Position {
  return {
    x: Math.floor((BOARD_WIDTH - shape[0].length) / 2),
    y: -1,
  };
}

export const WALL_KICKS_NORMAL: Position[][] = [
  [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: -1 }, { x: 0, y: 2 }, { x: -1, y: 2 }],
  [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: -2 }, { x: 1, y: -2 }],
  [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: 2 }, { x: 1, y: 2 }],
  [{ x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: -2 }, { x: -1, y: -2 }],
];

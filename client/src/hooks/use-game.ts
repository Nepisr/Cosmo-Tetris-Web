import { useCallback, useEffect, useRef, useState } from "react";
import {
  Board,
  Difficulty,
  Tetromino,
  Position,
  TETROMINOES,
  createEmptyBoard,
  generateBag,
  rotateMatrix,
  isValidPosition,
  getGhostPosition,
  placePiece,
  clearLines,
  calculateScore,
  getLevel,
  getDropInterval,
  getSpawnPosition,
  BOARD_WIDTH,
} from "@/lib/tetris";
import {
  playMove,
  playRotate,
  playHardDrop,
  playLineClear,
  playGameOver,
} from "@/lib/audio";

export type GameState = "idle" | "playing" | "paused" | "gameover";

export interface GameData {
  board: Board;
  currentPiece: Tetromino | null;
  currentPosition: Position;
  currentShape: number[][];
  ghostPosition: Position;
  nextPieces: string[];
  holdPiece: string | null;
  canHold: boolean;
  score: number;
  level: number;
  lines: number;
  gameState: GameState;
  clearedRows: number[];
  shakeIntensity: number;
}

export interface GameActions {
  startGame: (difficulty: Difficulty) => void;
  moveLeft: () => void;
  moveRight: () => void;
  moveDown: () => boolean;
  rotate: () => void;
  hardDrop: () => void;
  hold: () => void;
  togglePause: () => void;
  reset: () => void;
}

export function useGame(): [GameData, GameActions] {
  const [board, setBoard] = useState<Board>(createEmptyBoard());
  const [currentPieceKey, setCurrentPieceKey] = useState<string | null>(null);
  const [currentPosition, setCurrentPosition] = useState<Position>({ x: 0, y: 0 });
  const [currentShape, setCurrentShape] = useState<number[][]>([]);
  const [nextPieces, setNextPieces] = useState<string[]>([]);
  const [holdPiece, setHoldPiece] = useState<string | null>(null);
  const [canHold, setCanHold] = useState(true);
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [clearedRows, setClearedRows] = useState<number[]>([]);
  const [shakeIntensity, setShakeIntensity] = useState(0);

  const difficultyRef = useRef<Difficulty>("ranger");
  const bagRef = useRef<string[]>([]);
  const dropTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const boardRef = useRef(board);
  const posRef = useRef(currentPosition);
  const shapeRef = useRef(currentShape);
  const pieceKeyRef = useRef(currentPieceKey);
  const gameStateRef = useRef(gameState);
  const linesRef = useRef(lines);
  const scoreRef = useRef(score);

  boardRef.current = board;
  posRef.current = currentPosition;
  shapeRef.current = currentShape;
  pieceKeyRef.current = currentPieceKey;
  gameStateRef.current = gameState;
  linesRef.current = lines;
  scoreRef.current = score;

  const currentPiece = currentPieceKey ? TETROMINOES[currentPieceKey] : null;
  const ghostPosition = currentPiece
    ? getGhostPosition(board, currentShape, currentPosition)
    : { x: 0, y: 0 };

  const level = getLevel(lines);

  function getNextFromBag(): string {
    if (bagRef.current.length === 0) {
      bagRef.current = generateBag();
    }
    return bagRef.current.pop()!;
  }

  const spawnPiece = useCallback((pieceKey?: string) => {
    const key = pieceKey || getNextFromBag();
    const piece = TETROMINOES[key];
    const pos = getSpawnPosition(piece.shape);

    if (!isValidPosition(boardRef.current, piece.shape, pos)) {
      setGameState("gameover");
      playGameOver();
      return;
    }

    setCurrentPieceKey(key);
    setCurrentShape(piece.shape);
    setCurrentPosition(pos);
    setCanHold(true);

    setNextPieces((prev) => {
      const next = [...prev];
      if (next.length < 3) {
        while (next.length < 3) next.push(getNextFromBag());
      }
      return next;
    });
  }, []);

  const lockPiece = useCallback(() => {
    if (!pieceKeyRef.current) return;
    const piece = TETROMINOES[pieceKeyRef.current];
    const newBoard = placePiece(boardRef.current, shapeRef.current, posRef.current, piece.color);
    const { newBoard: clearedBoard, linesCleared, clearedRows: rows } = clearLines(newBoard);

    if (linesCleared > 0) {
      setClearedRows(rows);
      playLineClear(linesCleared);
      setTimeout(() => setClearedRows([]), 300);
    }

    const newLines = linesRef.current + linesCleared;
    const newLevel = getLevel(newLines);
    const addedScore = calculateScore(linesCleared, newLevel);

    setBoard(clearedBoard);
    setLines(newLines);
    setScore((prev) => prev + addedScore);

    setNextPieces((prev) => {
      const next = [...prev];
      const nextKey = next.shift();
      while (next.length < 3) next.push(getNextFromBag());
      setCurrentPieceKey(null);
      setTimeout(() => spawnPiece(nextKey), 50);
      return next;
    });
  }, [spawnPiece]);

  const moveLeft = useCallback(() => {
    if (gameStateRef.current !== "playing" || !shapeRef.current.length) return;
    const newPos = { x: posRef.current.x - 1, y: posRef.current.y };
    if (isValidPosition(boardRef.current, shapeRef.current, newPos)) {
      setCurrentPosition(newPos);
      playMove();
    }
  }, []);

  const moveRight = useCallback(() => {
    if (gameStateRef.current !== "playing" || !shapeRef.current.length) return;
    const newPos = { x: posRef.current.x + 1, y: posRef.current.y };
    if (isValidPosition(boardRef.current, shapeRef.current, newPos)) {
      setCurrentPosition(newPos);
      playMove();
    }
  }, []);

  const moveDown = useCallback((): boolean => {
    if (gameStateRef.current !== "playing" || !shapeRef.current.length) return false;
    const newPos = { x: posRef.current.x, y: posRef.current.y + 1 };
    if (isValidPosition(boardRef.current, shapeRef.current, newPos)) {
      setCurrentPosition(newPos);
      return true;
    }
    lockPiece();
    return false;
  }, [lockPiece]);

  const rotate = useCallback(() => {
    if (gameStateRef.current !== "playing" || !shapeRef.current.length) return;
    const rotated = rotateMatrix(shapeRef.current);
    const kicks = [
      { x: 0, y: 0 },
      { x: -1, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: -1 },
      { x: -2, y: 0 },
      { x: 2, y: 0 },
    ];
    for (const kick of kicks) {
      const newPos = { x: posRef.current.x + kick.x, y: posRef.current.y + kick.y };
      if (isValidPosition(boardRef.current, rotated, newPos)) {
        setCurrentShape(rotated);
        setCurrentPosition(newPos);
        playRotate();
        return;
      }
    }
  }, []);

  const hardDrop = useCallback(() => {
    if (gameStateRef.current !== "playing" || !shapeRef.current.length) return;
    const ghost = getGhostPosition(boardRef.current, shapeRef.current, posRef.current);
    const dropDistance = ghost.y - posRef.current.y;
    setScore((prev) => prev + dropDistance * 2);
    setCurrentPosition(ghost);
    setShakeIntensity(3);
    setTimeout(() => setShakeIntensity(0), 150);
    playHardDrop();
    setTimeout(() => {
      posRef.current = ghost;
      lockPiece();
    }, 30);
  }, [lockPiece]);

  const hold = useCallback(() => {
    if (gameStateRef.current !== "playing" || !canHold || !pieceKeyRef.current) return;
    const currentKey = pieceKeyRef.current;
    if (holdPiece) {
      spawnPiece(holdPiece);
    } else {
      setNextPieces((prev) => {
        const next = [...prev];
        const nextKey = next.shift();
        while (next.length < 3) next.push(getNextFromBag());
        setTimeout(() => spawnPiece(nextKey), 50);
        return next;
      });
    }
    setHoldPiece(currentKey);
    setCanHold(false);
    playMove();
  }, [canHold, holdPiece, spawnPiece]);

  const startGame = useCallback((difficulty: Difficulty) => {
    difficultyRef.current = difficulty;
    bagRef.current = generateBag();
    const initialNext = [getNextFromBag(), getNextFromBag(), getNextFromBag()];

    setBoard(createEmptyBoard());
    setScore(0);
    setLines(0);
    setHoldPiece(null);
    setCanHold(true);
    setClearedRows([]);
    setShakeIntensity(0);
    setNextPieces(initialNext);
    setGameState("playing");

    const firstPiece = getNextFromBag();
    setTimeout(() => spawnPiece(firstPiece), 100);
  }, [spawnPiece]);

  const togglePause = useCallback(() => {
    if (gameStateRef.current === "playing") {
      setGameState("paused");
    } else if (gameStateRef.current === "paused") {
      setGameState("playing");
    }
  }, []);

  const reset = useCallback(() => {
    if (dropTimerRef.current) clearInterval(dropTimerRef.current);
    setBoard(createEmptyBoard());
    setCurrentPieceKey(null);
    setCurrentShape([]);
    setCurrentPosition({ x: 0, y: 0 });
    setNextPieces([]);
    setHoldPiece(null);
    setCanHold(true);
    setScore(0);
    setLines(0);
    setGameState("idle");
    setClearedRows([]);
    setShakeIntensity(0);
  }, []);

  useEffect(() => {
    if (gameState !== "playing") {
      if (dropTimerRef.current) {
        clearInterval(dropTimerRef.current);
        dropTimerRef.current = null;
      }
      return;
    }

    const interval = getDropInterval(level, difficultyRef.current);
    dropTimerRef.current = setInterval(() => {
      if (gameStateRef.current === "playing") {
        moveDown();
      }
    }, interval);

    return () => {
      if (dropTimerRef.current) clearInterval(dropTimerRef.current);
    };
  }, [gameState, level, moveDown]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (gameStateRef.current === "gameover" || gameStateRef.current === "idle") return;
      if (e.key === "Escape" || e.key === "p" || e.key === "P") {
        e.preventDefault();
        togglePause();
        return;
      }
      if (gameStateRef.current !== "playing") return;

      switch (e.key) {
        case "ArrowLeft":
        case "a":
          e.preventDefault();
          moveLeft();
          break;
        case "ArrowRight":
        case "d":
          e.preventDefault();
          moveRight();
          break;
        case "ArrowDown":
        case "s":
          e.preventDefault();
          moveDown();
          break;
        case "ArrowUp":
        case "w":
          e.preventDefault();
          rotate();
          break;
        case " ":
          e.preventDefault();
          hardDrop();
          break;
        case "c":
        case "C":
        case "Shift":
          e.preventDefault();
          hold();
          break;
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [moveLeft, moveRight, moveDown, rotate, hardDrop, hold, togglePause]);

  const gameData: GameData = {
    board,
    currentPiece,
    currentPosition,
    currentShape,
    ghostPosition,
    nextPieces,
    holdPiece,
    canHold,
    score,
    level,
    lines,
    gameState,
    clearedRows,
    shakeIntensity,
  };

  const gameActions: GameActions = {
    startGame,
    moveLeft,
    moveRight,
    moveDown,
    rotate,
    hardDrop,
    hold,
    togglePause,
    reset,
  };

  return [gameData, gameActions];
}

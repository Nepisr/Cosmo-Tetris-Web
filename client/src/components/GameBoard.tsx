import { useEffect, useRef } from "react";
import { Board, BOARD_WIDTH, BOARD_HEIGHT, CELL_SIZE, TETROMINOES } from "@/lib/tetris";
import type { GameData } from "@/hooks/use-game";

interface GameBoardProps {
  data: GameData;
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawNeonBlock(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  isGhost = false,
  isActive = false
) {
  const padding = 1;
  const bx = x * size + padding;
  const by = y * size + padding;
  const bs = size - padding * 2;

  if (isGhost) {
    ctx.save();
    ctx.shadowBlur = 12;
    ctx.shadowColor = hexToRgba(color, 0.4);

    ctx.strokeStyle = hexToRgba(color, 0.5);
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.strokeRect(bx, by, bs, bs);
    ctx.setLineDash([]);

    ctx.fillStyle = hexToRgba(color, 0.08);
    ctx.fillRect(bx, by, bs, bs);

    ctx.restore();
    return;
  }

  ctx.save();

  if (isActive) {
    ctx.shadowBlur = 18;
    ctx.shadowColor = hexToRgba(color, 0.8);
  } else {
    ctx.shadowBlur = 8;
    ctx.shadowColor = hexToRgba(color, 0.5);
  }

  const gradient = ctx.createLinearGradient(bx, by, bx + bs, by + bs);
  gradient.addColorStop(0, hexToRgba(color, 0.9));
  gradient.addColorStop(0.5, color);
  gradient.addColorStop(1, hexToRgba(color, 0.7));
  ctx.fillStyle = gradient;
  ctx.fillRect(bx, by, bs, bs);

  if (isActive) {
    ctx.shadowBlur = 25;
    ctx.shadowColor = hexToRgba(color, 0.6);
    ctx.fillRect(bx, by, bs, bs);
  }

  ctx.shadowBlur = 0;

  const innerGrad = ctx.createLinearGradient(bx, by, bx, by + bs);
  innerGrad.addColorStop(0, "rgba(255,255,255,0.3)");
  innerGrad.addColorStop(0.3, "rgba(255,255,255,0.05)");
  innerGrad.addColorStop(1, "rgba(0,0,0,0.15)");
  ctx.fillStyle = innerGrad;
  ctx.fillRect(bx + 2, by + 2, bs - 4, bs - 4);

  ctx.strokeStyle = hexToRgba(color, isActive ? 0.6 : 0.3);
  ctx.lineWidth = isActive ? 1 : 0.5;
  ctx.strokeRect(bx + 0.5, by + 0.5, bs - 1, bs - 1);

  ctx.restore();
}

export default function GameBoard({ data }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = BOARD_WIDTH * CELL_SIZE;
    const h = BOARD_HEIGHT * CELL_SIZE;
    canvas.width = w;
    canvas.height = h;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "rgba(5, 2, 18, 0.85)";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(100, 80, 200, 0.08)";
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= BOARD_WIDTH; x++) {
      ctx.beginPath();
      ctx.moveTo(x * CELL_SIZE, 0);
      ctx.lineTo(x * CELL_SIZE, h);
      ctx.stroke();
    }
    for (let y = 0; y <= BOARD_HEIGHT; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * CELL_SIZE);
      ctx.lineTo(w, y * CELL_SIZE);
      ctx.stroke();
    }

    for (let y = 0; y < BOARD_HEIGHT; y++) {
      for (let x = 0; x < BOARD_WIDTH; x++) {
        const cell = data.board[y][x];
        if (cell) {
          const isClearing = data.clearedRows.includes(y);
          if (isClearing) {
            ctx.save();
            ctx.globalAlpha = 0.5;
            ctx.fillStyle = "#ffffff";
            ctx.shadowBlur = 20;
            ctx.shadowColor = "#ffffff";
            ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
            ctx.restore();
          } else {
            drawNeonBlock(ctx, x, y, CELL_SIZE, cell);
          }
        }
      }
    }

    if (data.currentPiece && data.currentShape.length > 0) {
      for (let r = 0; r < data.currentShape.length; r++) {
        for (let c = 0; c < data.currentShape[r].length; c++) {
          if (data.currentShape[r][c]) {
            const gy = data.ghostPosition.y + r;
            const gx = data.ghostPosition.x + c;
            if (gy >= 0) {
              drawNeonBlock(ctx, gx, gy, CELL_SIZE, data.currentPiece.color, true);
            }
          }
        }
      }

      for (let r = 0; r < data.currentShape.length; r++) {
        for (let c = 0; c < data.currentShape[r].length; c++) {
          if (data.currentShape[r][c]) {
            const py = data.currentPosition.y + r;
            const px = data.currentPosition.x + c;
            if (py >= 0) {
              drawNeonBlock(ctx, px, py, CELL_SIZE, data.currentPiece.color, false, true);
            }
          }
        }
      }
    }

    ctx.strokeStyle = "rgba(130, 100, 255, 0.3)";
    ctx.lineWidth = 2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = "rgba(130, 100, 255, 0.2)";
    ctx.strokeRect(1, 1, w - 2, h - 2);
    ctx.shadowBlur = 0;
  }, [data]);

  const shakeStyle = data.shakeIntensity > 0
    ? {
        transform: `translate(${(Math.random() - 0.5) * data.shakeIntensity * 2}px, ${(Math.random() - 0.5) * data.shakeIntensity * 2}px)`,
      }
    : {};

  return (
    <div className="relative" style={shakeStyle}>
      <canvas
        ref={canvasRef}
        data-testid="game-board-canvas"
        className="rounded-md"
        style={{
          width: BOARD_WIDTH * CELL_SIZE,
          height: BOARD_HEIGHT * CELL_SIZE,
          boxShadow: "0 0 30px rgba(130, 100, 255, 0.15), inset 0 0 30px rgba(5, 2, 18, 0.5)",
        }}
      />
      {data.gameState === "paused" && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-md">
          <div className="text-center">
            <p className="text-2xl font-bold text-white tracking-widest font-orbitron">PAUSED</p>
            <p className="text-sm text-white/50 mt-2">Press ESC to resume</p>
          </div>
        </div>
      )}
    </div>
  );
}

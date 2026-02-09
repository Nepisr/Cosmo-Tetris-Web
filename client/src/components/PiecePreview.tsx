import { useEffect, useRef } from "react";
import { TETROMINOES } from "@/lib/tetris";

interface PiecePreviewProps {
  pieceKey: string | null;
  size?: number;
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function PiecePreview({ pieceKey, size = 20 }: PiecePreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const canvasSize = 4 * size;
    canvas.width = canvasSize;
    canvas.height = canvasSize;

    ctx.clearRect(0, 0, canvasSize, canvasSize);

    if (!pieceKey) return;
    const piece = TETROMINOES[pieceKey];
    if (!piece) return;

    const shape = piece.shape;
    const rows = shape.length;
    const cols = shape[0].length;

    const offsetX = (canvasSize - cols * size) / 2;
    const offsetY = (canvasSize - rows * size) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (shape[r][c]) {
          const bx = offsetX + c * size + 1;
          const by = offsetY + r * size + 1;
          const bs = size - 2;

          const gradient = ctx.createLinearGradient(bx, by, bx + bs, by + bs);
          gradient.addColorStop(0, hexToRgba(piece.color, 0.9));
          gradient.addColorStop(1, hexToRgba(piece.color, 0.7));
          ctx.fillStyle = gradient;
          ctx.shadowBlur = 6;
          ctx.shadowColor = hexToRgba(piece.color, 0.5);
          ctx.fillRect(bx, by, bs, bs);
          ctx.shadowBlur = 0;

          const inner = ctx.createLinearGradient(bx, by, bx, by + bs);
          inner.addColorStop(0, "rgba(255,255,255,0.2)");
          inner.addColorStop(1, "rgba(0,0,0,0.1)");
          ctx.fillStyle = inner;
          ctx.fillRect(bx + 2, by + 2, bs - 4, bs - 4);
        }
      }
    }
  }, [pieceKey, size]);

  return <canvas ref={canvasRef} style={{ width: 4 * size, height: 4 * size }} />;
}

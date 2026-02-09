import { useEffect, useRef } from "react";
import { Pause, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import GameBoard from "@/components/GameBoard";
import PiecePreview from "@/components/PiecePreview";
import GlassPanel from "@/components/GlassPanel";
import MuteButton from "@/components/MuteButton";
import { Difficulty, DIFFICULTY_CONFIG } from "@/lib/tetris";
import type { GameData, GameActions } from "@/hooks/use-game";

interface GameScreenProps {
  data: GameData;
  actions: GameActions;
  difficulty: Difficulty;
  onGameOver: () => void;
}

export default function GameScreen({ data, actions, difficulty, onGameOver }: GameScreenProps) {
  const prevState = useRef(data.gameState);

  useEffect(() => {
    if (prevState.current === "playing" && data.gameState === "gameover") {
      onGameOver();
    }
    prevState.current = data.gameState;
  }, [data.gameState, onGameOver]);

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
      <div className="flex items-start gap-4 flex-wrap justify-center">
        <div className="flex flex-col gap-3 w-28">
          <GlassPanel className="p-3">
            <p className="text-[10px] text-white/40 uppercase tracking-wider mb-2 text-center font-orbitron">Hold</p>
            <div className="flex justify-center">
              <PiecePreview pieceKey={data.holdPiece} size={16} />
            </div>
            <p className="text-[9px] text-white/25 text-center mt-1">Shift / C</p>
          </GlassPanel>

          <GlassPanel className="p-3">
            <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1 text-center font-orbitron">
              {DIFFICULTY_CONFIG[difficulty].label}
            </p>
          </GlassPanel>

          <GlassPanel className="p-3">
            <div className="space-y-2">
              <div>
                <p className="text-[10px] text-white/40 uppercase tracking-wider">Score</p>
                <p className="text-lg font-bold text-white/90 font-jetbrains" data-testid="text-score">
                  {data.score.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-white/40 uppercase tracking-wider">Level</p>
                <p className="text-lg font-bold text-purple-300/90 font-jetbrains" data-testid="text-level">
                  {data.level}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-white/40 uppercase tracking-wider">Lines</p>
                <p className="text-lg font-bold text-cyan-300/90 font-jetbrains" data-testid="text-lines">
                  {data.lines}
                </p>
              </div>
            </div>
          </GlassPanel>
        </div>

        <GameBoard data={data} />

        <div className="flex flex-col gap-3 w-28">
          <GlassPanel className="p-3">
            <p className="text-[10px] text-white/40 uppercase tracking-wider mb-2 text-center font-orbitron">Next</p>
            <div className="flex flex-col items-center gap-1">
              {data.nextPieces.slice(0, 3).map((key, i) => (
                <div key={i} className={i > 0 ? "opacity-50" : ""}>
                  <PiecePreview pieceKey={key} size={i === 0 ? 16 : 12} />
                </div>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-3">
            <p className="text-[10px] text-white/40 uppercase tracking-wider mb-2 text-center font-orbitron">Controls</p>
            <div className="space-y-1 text-[9px] text-white/30">
              <div className="flex justify-between gap-1 flex-wrap">
                <span>Move</span><span className="font-mono">&larr; &rarr;</span>
              </div>
              <div className="flex justify-between gap-1 flex-wrap">
                <span>Soft Drop</span><span className="font-mono">&darr;</span>
              </div>
              <div className="flex justify-between gap-1 flex-wrap">
                <span>Hard Drop</span><span className="font-mono">Space</span>
              </div>
              <div className="flex justify-between gap-1 flex-wrap">
                <span>Rotate</span><span className="font-mono">&uarr;</span>
              </div>
              <div className="flex justify-between gap-1 flex-wrap">
                <span>Hold</span><span className="font-mono">C</span>
              </div>
              <div className="flex justify-between gap-1 flex-wrap">
                <span>Pause</span><span className="font-mono">ESC</span>
              </div>
            </div>
          </GlassPanel>

          <div className="flex gap-1 justify-center">
            <Button
              size="icon"
              variant="ghost"
              onClick={actions.togglePause}
              data-testid="button-pause"
              className="text-white/40"
            >
              <Pause className="w-4 h-4" />
            </Button>
            <MuteButton />
          </div>
        </div>
      </div>
    </div>
  );
}

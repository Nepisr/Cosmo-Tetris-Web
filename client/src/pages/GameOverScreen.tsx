import { Trophy, RotateCw, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlassPanel from "@/components/GlassPanel";
import { Difficulty, DIFFICULTY_CONFIG } from "@/lib/tetris";

interface GameOverScreenProps {
  score: number;
  level: number;
  lines: number;
  difficulty: Difficulty;
  onRestart: () => void;
  onLeaderboard: () => void;
  onMenu: () => void;
}

export default function GameOverScreen({
  score,
  level,
  lines,
  difficulty,
  onRestart,
  onLeaderboard,
  onMenu,
}: GameOverScreenProps) {
  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
      <GlassPanel glow className="w-full max-w-sm p-8">
        <div className="text-center mb-6">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4"
            style={{ background: "linear-gradient(135deg, rgba(255,80,80,0.3), rgba(255,150,50,0.2))" }}
          >
            <Trophy className="w-7 h-7 text-orange-300" />
          </div>
          <h2 className="text-2xl font-bold text-white/90 tracking-wider uppercase mb-1 font-orbitron">
            Game Over
          </h2>
          <p className="text-white/35 text-xs">{DIFFICULTY_CONFIG[difficulty].label}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="text-center p-3 rounded-md" style={{ background: "rgba(255,255,255,0.04)" }}>
            <p className="text-[10px] text-white/40 uppercase tracking-wider">Score</p>
            <p className="text-xl font-bold text-white/90 font-jetbrains mt-1" data-testid="text-final-score">
              {score.toLocaleString()}
            </p>
          </div>
          <div className="text-center p-3 rounded-md" style={{ background: "rgba(255,255,255,0.04)" }}>
            <p className="text-[10px] text-white/40 uppercase tracking-wider">Level</p>
            <p className="text-xl font-bold text-purple-300/90 font-jetbrains mt-1" data-testid="text-final-level">
              {level}
            </p>
          </div>
          <div className="text-center p-3 rounded-md" style={{ background: "rgba(255,255,255,0.04)" }}>
            <p className="text-[10px] text-white/40 uppercase tracking-wider">Lines</p>
            <p className="text-xl font-bold text-cyan-300/90 font-jetbrains mt-1" data-testid="text-final-lines">
              {lines}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={onRestart}
            data-testid="button-restart"
            className="w-full py-3 text-sm font-semibold tracking-wider uppercase gap-2 flex-wrap"
            style={{
              background: "linear-gradient(135deg, rgba(130,100,255,0.7), rgba(80,60,200,0.7))",
              border: "1px solid rgba(130,100,255,0.4)",
            }}
          >
            <RotateCw className="w-4 h-4" />
            Play Again
          </Button>

          <Button
            onClick={onLeaderboard}
            data-testid="button-view-leaderboard"
            className="w-full py-3 text-sm font-semibold tracking-wider uppercase gap-2 flex-wrap"
            variant="outline"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.8)",
            }}
          >
            <Trophy className="w-4 h-4" />
            Leaderboard
          </Button>

          <Button
            variant="ghost"
            onClick={onMenu}
            data-testid="button-back-menu"
            className="w-full text-white/40 text-xs gap-1 flex-wrap"
          >
            <ArrowLeft className="w-3 h-3" />
            Main Menu
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}

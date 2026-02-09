import { Gamepad2, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlassPanel from "@/components/GlassPanel";
import MuteButton from "@/components/MuteButton";
import { playMenuSelect } from "@/lib/audio";

interface MainMenuProps {
  nickname: string;
  onPlay: () => void;
  onLeaderboard: () => void;
}

export default function MainMenu({ nickname, onPlay, onLeaderboard }: MainMenuProps) {
  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
      <GlassPanel glow className="w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <h1
            className="text-3xl font-bold tracking-wider mb-1 font-orbitron animate-gradient-shift"
            style={{
              background: "linear-gradient(135deg, #c8b8ff, #80d0ff, #c8b8ff)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            COSMO TETRIS
          </h1>
          <p className="text-white/45 text-[10px] tracking-wide mb-1">by Andrei Nepomniashchii</p>
          <p className="text-white/40 text-xs tracking-wide">
            Welcome, <span className="text-purple-300/80" data-testid="text-nickname">{nickname}</span>
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() => { playMenuSelect(); onPlay(); }}
            data-testid="button-play"
            className="w-full py-3 text-sm font-semibold tracking-wider uppercase gap-2 flex-wrap"
            style={{
              background: "linear-gradient(135deg, rgba(130,100,255,0.7), rgba(80,60,200,0.7))",
              border: "1px solid rgba(130,100,255,0.4)",
            }}
          >
            <Gamepad2 className="w-4 h-4" />
            Play Game
          </Button>

          <Button
            onClick={() => { playMenuSelect(); onLeaderboard(); }}
            data-testid="button-leaderboard"
            className="w-full py-3 text-sm font-semibold tracking-wider uppercase gap-2 flex-wrap"
            variant="outline"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.8)",
            }}
          >
            <Trophy className="w-4 h-4" />
            Global Leaderboard
          </Button>
        </div>

        <div className="flex justify-center mt-6">
          <MuteButton />
        </div>
      </GlassPanel>
    </div>
  );
}

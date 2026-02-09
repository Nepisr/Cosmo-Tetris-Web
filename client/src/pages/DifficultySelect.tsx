import { ArrowLeft, Zap, Shield, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlassPanel from "@/components/GlassPanel";
import { Difficulty, DIFFICULTY_CONFIG } from "@/lib/tetris";
import { playMenuSelect } from "@/lib/audio";

interface DifficultySelectProps {
  onSelect: (difficulty: Difficulty) => void;
  onBack: () => void;
}

const ICONS: Record<Difficulty, typeof Shield> = {
  space_cadet: Shield,
  ranger: Zap,
  galaxy_commander: Flame,
};

const COLORS: Record<Difficulty, string> = {
  space_cadet: "rgba(80, 200, 120, 0.6)",
  ranger: "rgba(100, 150, 255, 0.6)",
  galaxy_commander: "rgba(255, 80, 80, 0.6)",
};

const BORDER_COLORS: Record<Difficulty, string> = {
  space_cadet: "rgba(80, 200, 120, 0.3)",
  ranger: "rgba(100, 150, 255, 0.3)",
  galaxy_commander: "rgba(255, 80, 80, 0.3)",
};

export default function DifficultySelect({ onSelect, onBack }: DifficultySelectProps) {
  const difficulties: Difficulty[] = ["space_cadet", "ranger", "galaxy_commander"];

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
      <GlassPanel glow className="w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-white/90 tracking-wider uppercase mb-1 font-orbitron">
            Select Difficulty
          </h2>
          <p className="text-white/35 text-xs">Choose your challenge level</p>
        </div>

        <div className="space-y-3">
          {difficulties.map((diff) => {
            const config = DIFFICULTY_CONFIG[diff];
            const Icon = ICONS[diff];
            return (
              <button
                key={diff}
                onClick={() => { playMenuSelect(); onSelect(diff); }}
                data-testid={`button-difficulty-${diff}`}
                className="w-full p-4 rounded-md text-left transition-all duration-200 group"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid ${BORDER_COLORS[diff]}`,
                }}
              >
                <div className="flex items-center gap-3 flex-wrap">
                  <div
                    className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ background: COLORS[diff] }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white/90 tracking-wide">
                      {config.label}
                    </p>
                    <p className="text-xs text-white/40 mt-0.5">{config.description}</p>
                  </div>
                  <span className="text-xs text-white/30 font-mono flex-shrink-0">
                    {config.speedMultiplier}x
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <Button
            variant="ghost"
            onClick={onBack}
            data-testid="button-back"
            className="text-white/40 text-xs gap-1 flex-wrap"
          >
            <ArrowLeft className="w-3 h-3" />
            Back to Menu
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}

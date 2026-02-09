import { ArrowLeft, Trophy, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlassPanel from "@/components/GlassPanel";
import { useQuery } from "@tanstack/react-query";
import type { Score } from "@shared/schema";
import { playMenuSelect } from "@/lib/audio";

interface LeaderboardScreenProps {
  onBack: () => void;
}

const MEDAL_COLORS = ["#FFD700", "#C0C0C0", "#CD7F32"];

export default function LeaderboardScreen({ onBack }: LeaderboardScreenProps) {
  const { data: scores, isLoading } = useQuery<Score[]>({
    queryKey: ["/api/leaderboard"],
  });

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
      <GlassPanel glow className="w-full max-w-lg p-8">
        <div className="text-center mb-6">
          <Trophy className="w-8 h-8 text-yellow-400/80 mx-auto mb-2" />
          <h2 className="text-xl font-bold text-white/90 tracking-wider uppercase font-orbitron">
            Global Leaderboard
          </h2>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 text-purple-400 animate-spin" />
          </div>
        ) : !scores || scores.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-white/30 text-sm">No scores yet. Be the first!</p>
          </div>
        ) : (
          <div className="space-y-1.5 max-h-96 overflow-y-auto pr-1" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(130,100,255,0.3) transparent" }}>
            <div className="grid grid-cols-[2rem_1fr_5rem_4rem] gap-2 px-3 py-2 text-[10px] text-white/30 uppercase tracking-wider">
              <span>#</span>
              <span>Player</span>
              <span className="text-right">Score</span>
              <span className="text-right">Diff.</span>
            </div>
            {scores.map((entry, index) => (
              <div
                key={entry.id}
                data-testid={`leaderboard-row-${index}`}
                className="grid grid-cols-[2rem_1fr_5rem_4rem] gap-2 items-center px-3 py-2.5 rounded-md transition-colors"
                style={{
                  background: index < 3
                    ? `rgba(${index === 0 ? "255,215,0" : index === 1 ? "192,192,192" : "205,127,50"}, 0.06)`
                    : "rgba(255,255,255,0.02)",
                }}
              >
                <span
                  className="text-xs font-bold font-jetbrains"
                  style={{ color: index < 3 ? MEDAL_COLORS[index] : "rgba(255,255,255,0.3)" }}
                >
                  {index + 1}
                </span>
                <span className="text-sm text-white/80 truncate">{entry.nickname}</span>
                <span className="text-sm text-white/90 font-jetbrains text-right font-semibold">
                  {entry.score.toLocaleString()}
                </span>
                <span className="text-[10px] text-white/30 text-right truncate">
                  {entry.difficulty === "space_cadet"
                    ? "Cadet"
                    : entry.difficulty === "ranger"
                      ? "Ranger"
                      : "Cmdr"}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6">
          <Button
            variant="ghost"
            onClick={() => { playMenuSelect(); onBack(); }}
            data-testid="button-back-from-leaderboard"
            className="text-white/40 text-xs gap-1 flex-wrap"
          >
            <ArrowLeft className="w-3 h-3" />
            Back
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}

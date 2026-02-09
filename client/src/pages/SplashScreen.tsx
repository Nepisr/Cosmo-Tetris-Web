import { useState } from "react";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlassPanel from "@/components/GlassPanel";
import { initAudio, playMenuSelect } from "@/lib/audio";

interface SplashScreenProps {
  onEnter: (nickname: string) => void;
}

export default function SplashScreen({ onEnter }: SplashScreenProps) {
  const [nickname, setNickname] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await initAudio();
    playMenuSelect();
    onEnter(nickname.trim() || "Anonymous");
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
      <GlassPanel glow className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{ background: "linear-gradient(135deg, rgba(130,100,255,0.3), rgba(80,200,255,0.2))" }}>
            <Rocket className="w-8 h-8 text-purple-300" />
          </div>
          <h1
            className="text-4xl font-bold tracking-wider mb-2 font-orbitron animate-gradient-shift"
            style={{
              background: "linear-gradient(135deg, #c8b8ff, #80d0ff, #c8b8ff)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            data-testid="text-title"
          >
            COSMO TETRIS
          </h1>
          <p className="text-white/40 text-sm tracking-wide">A Cosmic Puzzle Experience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs text-white/50 uppercase tracking-wider mb-2">
              Your Callsign
            </label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Anonymous"
              maxLength={20}
              data-testid="input-nickname"
              className="w-full px-4 py-3 rounded-md text-white placeholder-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
          </div>

          <Button
            type="submit"
            data-testid="button-enter"
            className="w-full py-3 text-sm font-semibold tracking-wider uppercase"
            style={{
              background: "linear-gradient(135deg, rgba(130,100,255,0.7), rgba(80,60,200,0.7))",
              border: "1px solid rgba(130,100,255,0.4)",
            }}
          >
            Launch
          </Button>
        </form>
      </GlassPanel>
    </div>
  );
}

import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setMuted, isMuted } from "@/lib/audio";

export default function MuteButton() {
  const [muted, setMutedState] = useState(isMuted());

  function toggle() {
    const next = !muted;
    setMutedState(next);
    setMuted(next);
  }

  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={toggle}
      data-testid="button-mute-toggle"
      className="text-white/60 hover:text-white"
    >
      {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
    </Button>
  );
}

import { useState, useCallback, useRef } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Starfield from "@/components/Starfield";
import SplashScreen from "@/pages/SplashScreen";
import MainMenu from "@/pages/MainMenu";
import DifficultySelect from "@/pages/DifficultySelect";
import GameScreen from "@/pages/GameScreen";
import GameOverScreen from "@/pages/GameOverScreen";
import LeaderboardScreen from "@/pages/LeaderboardScreen";
import { useGame } from "@/hooks/use-game";
import { Difficulty } from "@/lib/tetris";
import { apiRequest } from "@/lib/queryClient";

type Screen = "splash" | "menu" | "difficulty" | "game" | "gameover" | "leaderboard";

function CosmoTetris() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [nickname, setNickname] = useState("Anonymous");
  const [difficulty, setDifficulty] = useState<Difficulty>("ranger");
  const [gameData, gameActions] = useGame();
  const scoreSubmittedRef = useRef(false);

  const handleEnter = useCallback((name: string) => {
    setNickname(name);
    setScreen("menu");
  }, []);

  const handlePlay = useCallback(() => {
    setScreen("difficulty");
  }, []);

  const handleDifficultySelect = useCallback((diff: Difficulty) => {
    setDifficulty(diff);
    scoreSubmittedRef.current = false;
    gameActions.startGame(diff);
    setScreen("game");
  }, [gameActions]);

  const handleGameOver = useCallback(async () => {
    if (!scoreSubmittedRef.current && gameData.score > 0) {
      scoreSubmittedRef.current = true;
      try {
        await apiRequest("POST", "/api/score", {
          nickname,
          score: gameData.score,
          difficulty,
          level: gameData.level,
          lines: gameData.lines,
        });
        queryClient.invalidateQueries({ queryKey: ["/api/leaderboard"] });
      } catch (e) {
        console.error("Failed to submit score:", e);
      }
    }
    setScreen("gameover");
  }, [nickname, gameData.score, gameData.level, gameData.lines, difficulty]);

  const handleRestart = useCallback(() => {
    scoreSubmittedRef.current = false;
    gameActions.startGame(difficulty);
    setScreen("game");
  }, [gameActions, difficulty]);

  const handleMenu = useCallback(() => {
    gameActions.reset();
    setScreen("menu");
  }, [gameActions]);

  const handleLeaderboard = useCallback(() => {
    setScreen("leaderboard");
  }, []);

  const handleBackFromLeaderboard = useCallback(() => {
    if (gameData.gameState === "gameover") {
      setScreen("gameover");
    } else {
      setScreen("menu");
    }
  }, [gameData.gameState]);

  return (
    <div className="min-h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #050218, #0a0428, #080320)" }}>
      <Starfield />

      {screen === "splash" && <SplashScreen onEnter={handleEnter} />}
      {screen === "menu" && (
        <MainMenu nickname={nickname} onPlay={handlePlay} onLeaderboard={handleLeaderboard} />
      )}
      {screen === "difficulty" && (
        <DifficultySelect onSelect={handleDifficultySelect} onBack={handleMenu} />
      )}
      {screen === "game" && (
        <GameScreen
          data={gameData}
          actions={gameActions}
          difficulty={difficulty}
          onGameOver={handleGameOver}
        />
      )}
      {screen === "gameover" && (
        <GameOverScreen
          score={gameData.score}
          level={gameData.level}
          lines={gameData.lines}
          difficulty={difficulty}
          onRestart={handleRestart}
          onLeaderboard={handleLeaderboard}
          onMenu={handleMenu}
        />
      )}
      {screen === "leaderboard" && <LeaderboardScreen onBack={handleBackFromLeaderboard} />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <CosmoTetris />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

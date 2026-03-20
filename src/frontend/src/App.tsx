import { Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { GameScreen } from "./components/GameScreen";
import { HomeScreen } from "./components/HomeScreen";
import { PlayerSetup } from "./components/PlayerSetup";
import { Scoreboard } from "./components/Scoreboard";
import { SubjectSelection } from "./components/SubjectSelection";
import { useQuestions } from "./hooks/useQueries";
import {
  FALLBACK_QUESTIONS,
  type Player,
  type Question,
  type Screen,
  type Subject,
} from "./types/game";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [players, setPlayers] = useState<Player[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [finalPlayers, setFinalPlayers] = useState<Player[]>([]);
  const [gameKey, setGameKey] = useState(0);

  const { data: backendQuestions, isLoading: questionsLoading } = useQuestions(
    screen === "game" ? selectedSubject : null,
  );

  const questions: Question[] = (() => {
    if (!selectedSubject) return [];
    if (backendQuestions && backendQuestions.length > 0)
      return backendQuestions;
    return (
      FALLBACK_QUESTIONS[selectedSubject] ?? FALLBACK_QUESTIONS.generalKnowledge
    );
  })();

  const handlePlay = () => setScreen("setup");

  const handlePlayersReady = (ps: Player[]) => {
    setPlayers(ps);
    setScreen("subject");
  };

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setScreen("game");
    setGameKey((k) => k + 1);
  };

  const handleGameEnd = (finalPs: Player[]) => {
    setFinalPlayers(finalPs);
    setScreen("scoreboard");
  };

  const handlePlayAgain = () => {
    setSelectedSubject(null);
    setFinalPlayers([]);
    setScreen("home");
  };

  const pageVariants = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -16 },
  };

  const isLoadingQuestions =
    screen === "game" && questionsLoading && !backendQuestions;

  if (isLoadingQuestions) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-game-lightbg gap-4">
        <div className="text-5xl">📚</div>
        <Loader2
          className="w-8 h-8 animate-spin text-game-orange"
          data-ocid="app.loading_state"
        />
        <p className="font-bold text-foreground">Questions load हो रहे हैं...</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {screen === "home" && (
        <motion.div key="home" {...pageVariants} transition={{ duration: 0.3 }}>
          <HomeScreen onPlay={handlePlay} />
        </motion.div>
      )}
      {screen === "setup" && (
        <motion.div
          key="setup"
          {...pageVariants}
          transition={{ duration: 0.3 }}
        >
          <PlayerSetup
            onStart={handlePlayersReady}
            onBack={() => setScreen("home")}
          />
        </motion.div>
      )}
      {screen === "subject" && (
        <motion.div
          key="subject"
          {...pageVariants}
          transition={{ duration: 0.3 }}
        >
          <SubjectSelection
            players={players}
            onSelect={handleSubjectSelect}
            onBack={() => setScreen("setup")}
          />
        </motion.div>
      )}
      {screen === "game" && selectedSubject && questions.length > 0 && (
        <motion.div
          key={`game-${gameKey}`}
          {...pageVariants}
          transition={{ duration: 0.3 }}
        >
          <GameScreen
            key={gameKey}
            players={players}
            subject={selectedSubject}
            questions={questions}
            onGameEnd={handleGameEnd}
          />
        </motion.div>
      )}
      {screen === "scoreboard" && (
        <motion.div
          key="scoreboard"
          {...pageVariants}
          transition={{ duration: 0.3 }}
        >
          <Scoreboard players={finalPlayers} onPlayAgain={handlePlayAgain} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

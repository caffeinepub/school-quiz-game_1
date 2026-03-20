import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import {
  type AnswerState,
  type Player,
  type Question,
  SUBJECT_INFO,
  TOTAL_QUESTIONS,
} from "../types/game";

const TIMER_SECONDS = 20;
const ANSWER_LABELS = ["A", "B", "C", "D"];

interface Props {
  players: Player[];
  subject: string;
  questions: Question[];
  onGameEnd: (players: Player[]) => void;
}

export function GameScreen({
  players: initialPlayers,
  subject,
  questions,
  onGameEnd,
}: Props) {
  const [players, setPlayers] = useState<Player[]>(
    initialPlayers.map((p) => ({ ...p, score: 0 })),
  );
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("answering");
  const [timer, setTimer] = useState(TIMER_SECONDS);
  const [showTransition, setShowTransition] = useState(false);

  const capped = questions.slice(0, TOTAL_QUESTIONS);
  const currentQuestion = capped[currentQuestionIdx];
  const currentPlayer = players[currentPlayerIdx];
  const subjectInfo = SUBJECT_INFO[subject] ?? {
    label: subject,
    emoji: "📖",
    color: "text-foreground",
    bg: "",
  };

  const handleAnswer = useCallback(
    (answerIdx: number | null) => {
      if (answerState !== "answering") return;
      const isTimeout = answerIdx === null;
      const isCorrect =
        !isTimeout && BigInt(answerIdx) === currentQuestion.correctAnswer;

      setSelectedAnswer(answerIdx);
      setAnswerState(isTimeout ? "timeout" : isCorrect ? "correct" : "wrong");

      if (isCorrect) {
        setPlayers((prev) =>
          prev.map((p, i) =>
            i === currentPlayerIdx ? { ...p, score: p.score + 10 } : p,
          ),
        );
      }

      setTimeout(() => {
        const nextQuestion = currentQuestionIdx + 1;
        if (nextQuestion >= capped.length) {
          setPlayers((prev) => {
            onGameEnd(prev);
            return prev;
          });
          return;
        }

        setShowTransition(true);
        setTimeout(() => {
          setCurrentQuestionIdx(nextQuestion);
          setCurrentPlayerIdx((prev) => (prev + 1) % players.length);
          setSelectedAnswer(null);
          setAnswerState("answering");
          setTimer(TIMER_SECONDS);
          setShowTransition(false);
        }, 600);
      }, 1500);
    },
    [
      answerState,
      currentQuestion,
      currentPlayerIdx,
      currentQuestionIdx,
      capped.length,
      players.length,
      onGameEnd,
    ],
  );

  useEffect(() => {
    if (answerState !== "answering") return;
    if (timer <= 0) {
      handleAnswer(null);
      return;
    }
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer, answerState, handleAnswer]);

  if (!currentQuestion) return null;

  const timerPct = (timer / TIMER_SECONDS) * 100;
  const circumference = 2 * Math.PI * 20;
  const timerColor = timer > 10 ? "#43AA8B" : timer > 5 ? "#F8961E" : "#F94144";

  return (
    <div className="min-h-screen flex flex-col bg-game-lightbg">
      {/* Top bar */}
      <div className="bg-white shadow-xs border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{subjectInfo.emoji}</span>
            <span className="font-bold text-sm text-foreground">
              {subjectInfo.label}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              Q {currentQuestionIdx + 1}/{capped.length}
            </span>
            <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestionIdx + 1) / capped.length) * 100}%`,
                  background: "oklch(var(--game-orange))",
                }}
              />
            </div>
          </div>
          <div className="flex gap-2">
            {players.map((p, i) => (
              <div
                key={p.name}
                className={`text-xs font-bold rounded-full px-2 py-0.5 ${
                  i === currentPlayerIdx
                    ? "text-white"
                    : "text-foreground bg-muted"
                }`}
                style={i === currentPlayerIdx ? { background: p.color } : {}}
              >
                {p.score}
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center px-4 py-6">
        <div className="w-full max-w-lg">
          <AnimatePresence mode="wait">
            {!showTransition && (
              <motion.div
                key={`player-${currentPlayerIdx}-${currentQuestionIdx}`}
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 30, opacity: 0 }}
                className="flex items-center gap-3 mb-5"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-md"
                  style={{
                    background: `${currentPlayer.color}22`,
                    border: `3px solid ${currentPlayer.color}`,
                  }}
                >
                  {currentPlayer.emoji}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
                    अभी खेल रहा है
                  </p>
                  <p className="text-lg font-black text-foreground">
                    {currentPlayer.name} की बारी 🎯
                  </p>
                </div>
                {/* Timer circle */}
                <div
                  className="ml-auto relative"
                  style={{ width: 52, height: 52 }}
                >
                  <svg
                    width="52"
                    height="52"
                    aria-label={`Timer: ${timer} seconds remaining`}
                    role="img"
                    style={{ transform: "rotate(-90deg)" }}
                  >
                    <circle
                      cx="26"
                      cy="26"
                      r="20"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="4"
                    />
                    <circle
                      cx="26"
                      cy="26"
                      r="20"
                      fill="none"
                      stroke={timerColor}
                      strokeWidth="4"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference * (1 - timerPct / 100)}
                      strokeLinecap="round"
                      style={{
                        transition: "stroke-dashoffset 1s linear, stroke 0.5s",
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-sm font-black"
                      style={{ color: timerColor }}
                    >
                      {timer}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chalkboard Question */}
          <AnimatePresence mode="wait">
            {!showTransition && (
              <motion.div
                key={`q-${currentQuestionIdx}`}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="rounded-2xl p-6 mb-6 relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.38 0.08 165) 0%, oklch(0.30 0.07 165) 100%)",
                  boxShadow: "0 8px 32px oklch(0.38 0.08 165 / 0.4)",
                  border: "3px solid oklch(0.32 0.07 165)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, white 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                  }}
                />
                <div className="absolute top-2 left-4 right-4 h-0.5 bg-white opacity-20 rounded" />
                <div className="absolute top-4 left-4 right-4 h-0.5 bg-white opacity-10 rounded" />
                <p className="text-white text-xl font-bold relative z-10 leading-snug">
                  {currentQuestion.questionText}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Answer options */}
          <AnimatePresence mode="wait">
            {!showTransition && (
              <motion.div
                key={`options-${currentQuestionIdx}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 gap-3"
              >
                {currentQuestion.options.map((opt, i) => {
                  const isSelected = selectedAnswer === i;
                  const isCorrect = BigInt(i) === currentQuestion.correctAnswer;
                  const showResult = answerState !== "answering";

                  let bg = "bg-white hover:bg-orange-50";
                  let border = "border-border";
                  let textColor = "text-foreground";

                  if (showResult) {
                    if (isCorrect) {
                      bg = "bg-green-100";
                      border = "border-game-green";
                      textColor = "text-green-800";
                    } else if (isSelected && !isCorrect) {
                      bg = "bg-red-100";
                      border = "border-game-red";
                      textColor = "text-red-800";
                    }
                  } else if (isSelected) {
                    bg = "bg-orange-100";
                    border = "border-game-orange";
                  }

                  const optLabel = ANSWER_LABELS[i];

                  return (
                    <motion.button
                      key={optLabel}
                      type="button"
                      data-ocid={`game.button.${i + 1}` as any}
                      whileHover={
                        answerState === "answering" ? { scale: 1.02 } : {}
                      }
                      whileTap={
                        answerState === "answering" ? { scale: 0.97 } : {}
                      }
                      onClick={() =>
                        answerState === "answering" && handleAnswer(i)
                      }
                      disabled={answerState !== "answering"}
                      className={`${bg} ${textColor} border-2 ${border} rounded-2xl p-4 text-left transition-all shadow-xs`}
                    >
                      <span
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full text-white font-black text-sm mr-2 flex-shrink-0"
                        style={{
                          background:
                            showResult && isCorrect
                              ? "oklch(var(--game-green))"
                              : showResult && isSelected && !isCorrect
                                ? "oklch(var(--game-red))"
                                : "oklch(var(--game-orange))",
                        }}
                      >
                        {optLabel}
                      </span>
                      <span className="font-semibold text-sm">{opt}</span>
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Feedback overlay */}
          <AnimatePresence>
            {answerState !== "answering" && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
              >
                <div
                  className="text-center bg-white rounded-3xl shadow-game px-10 py-8"
                  style={{
                    border: `4px solid ${answerState === "correct" ? "#43AA8B" : "#F94144"}`,
                  }}
                >
                  <div className="text-6xl mb-2">
                    {answerState === "correct"
                      ? "🎉"
                      : answerState === "timeout"
                        ? "⏰"
                        : "😢"}
                  </div>
                  <p
                    className="text-2xl font-black"
                    style={{
                      color: answerState === "correct" ? "#43AA8B" : "#F94144",
                    }}
                  >
                    {answerState === "correct"
                      ? "शाबाश! +10 Points! 🌟"
                      : answerState === "timeout"
                        ? "Time Out! ⏰"
                        : "गलत जवाब! 😅"}
                  </p>
                  {answerState !== "correct" && (
                    <p className="text-sm text-muted-foreground mt-2">
                      सही जवाब:{" "}
                      <strong>
                        {
                          currentQuestion.options[
                            Number(currentQuestion.correctAnswer)
                          ]
                        }
                      </strong>
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Player scores row */}
          <div className="flex gap-2 mt-8 flex-wrap justify-center">
            {players.map((p, i) => (
              <div
                key={p.name}
                className={`flex items-center gap-2 rounded-full px-4 py-2 shadow-xs border transition-all ${
                  i === currentPlayerIdx ? "scale-110" : "opacity-70"
                }`}
                style={{
                  background: i === currentPlayerIdx ? `${p.color}22` : "white",
                  borderColor: i === currentPlayerIdx ? p.color : "transparent",
                }}
              >
                <span className="text-xl">{p.emoji}</span>
                <div>
                  <p className="text-xs font-semibold leading-none">{p.name}</p>
                  <p
                    className="text-base font-black"
                    style={{ color: p.color }}
                  >
                    {p.score}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

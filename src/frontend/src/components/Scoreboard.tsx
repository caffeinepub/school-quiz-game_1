import { Button } from "@/components/ui/button";
import { RotateCcw, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Player } from "../types/game";
import { StringLights } from "./StringLights";

interface Props {
  players: Player[];
  onPlayAgain: () => void;
}

interface ConfettiPiece {
  id: string;
  left: string;
  top: string;
  color: string;
  round: boolean;
  delay: string;
  duration: string;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  "#FF8A1F",
  "#2F8FEA",
  "#43AA8B",
  "#F94144",
  "#F9C74F",
].flatMap((color, ci) =>
  [0, 1, 2, 3].map((j) => ({
    id: `cp-${ci}-${j}`,
    left: `${ci * 20 + j * 5}%`,
    top: `-${10 + j * 8}px`,
    color,
    round: j % 2 === 0,
    delay: `${(ci + j) * 0.15}s`,
    duration: `${1.2 + j * 0.25}s`,
  })),
);

function Confetti() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {CONFETTI_PIECES.map((p) => (
        <div
          key={p.id}
          className="confetti absolute"
          style={{
            left: p.left,
            top: p.top,
            width: 10,
            height: 10,
            borderRadius: p.round ? "50%" : "2px",
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

const RANK_EMOJI = ["🥇", "🥈", "🥉", "4️⃣"];
const RANK_STARS = [3, 2, 1, 1];
const STAR_SETS = RANK_STARS.map((count, i) => ({
  id: `stars-${i}`,
  stars: Array.from({ length: count }, (_, s) => ({ id: `star-${i}-${s}` })),
}));

export function Scoreboard({ players, onPlayAgain }: Props) {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const winner = sorted[0];
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-game-lightbg relative">
      {show && <Confetti />}
      <StringLights />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 relative z-20">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-6">
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="text-7xl mb-3"
            >
              🏆
            </motion.div>
            <h2 className="text-4xl font-black text-game-navy">Game Over!</h2>
            <p className="text-lg text-game-orange font-bold mt-1">
              {winner.emoji} {winner.name} जीत गया! 🎉
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-game overflow-hidden mb-6">
            <div
              className="px-6 py-4 flex items-center gap-3"
              style={{ background: "oklch(var(--game-teal))" }}
            >
              <Trophy size={20} className="text-white" />
              <span className="text-white font-black text-lg">Leaderboard</span>
            </div>

            <div className="divide-y divide-border">
              {sorted.map((p, i) => (
                <motion.div
                  key={p.name}
                  data-ocid={`scoreboard.item.${i + 1}` as any}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`px-6 py-4 flex items-center gap-4 ${i === 0 ? "bg-yellow-50" : ""}`}
                >
                  <span className="text-2xl w-8 text-center">
                    {RANK_EMOJI[i]}
                  </span>
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{
                      background: `${p.color}22`,
                      border: `3px solid ${p.color}`,
                    }}
                  >
                    {p.emoji}
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-foreground">{p.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {i === 0
                        ? "🏆 Winner!"
                        : i === 1
                          ? "🥈 Runner-up"
                          : "Great effort!"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className="text-2xl font-black"
                      style={{ color: p.color }}
                    >
                      {p.score}
                    </p>
                    <p className="text-xs text-muted-foreground">points</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mb-6">
            {sorted.map((_, i) => {
              const set = STAR_SETS[Math.min(i, STAR_SETS.length - 1)];
              return (
                <div key={set.id} className="flex">
                  {set.stars.map((star) => (
                    <span key={star.id} className="text-xl">
                      ⭐
                    </span>
                  ))}
                </div>
              );
            })}
          </div>

          <Button
            data-ocid="scoreboard.primary_button"
            onClick={onPlayAgain}
            className="w-full rounded-full font-black py-6 bg-game-orange hover:bg-game-orange text-white border-0 shadow-game text-lg transition-transform hover:scale-105"
          >
            <RotateCcw size={20} className="mr-2" /> फिर से खेलें 🎮
          </Button>
        </motion.div>
      </main>

      <footer className="text-center py-4 text-xs text-muted-foreground relative z-20">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          className="underline hover:text-foreground"
          target="_blank"
          rel="noreferrer"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PLAYER_COLORS, type Player } from "../types/game";
import { StringLights } from "./StringLights";

// Fixed slot IDs — never change order
const SLOT_IDS = ["slot-a", "slot-b", "slot-c", "slot-d"];

interface Props {
  onStart: (players: Player[]) => void;
  onBack: () => void;
}

export function PlayerSetup({ onStart, onBack }: Props) {
  const [names, setNames] = useState(["Player 1", "Player 2"]);

  const addPlayer = () => {
    if (names.length < 4)
      setNames((prev) => [...prev, `Player ${prev.length + 1}`]);
  };

  const removePlayer = (idx: number) => {
    if (names.length > 2) setNames((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateName = (idx: number, val: string) => {
    setNames((prev) => prev.map((n, i) => (i === idx ? val : n)));
  };

  const handleStart = () => {
    const players: Player[] = names.map((name, i) => ({
      name: name.trim() || `Player ${i + 1}`,
      score: 0,
      color: PLAYER_COLORS[i].color,
      bgClass: PLAYER_COLORS[i].bgClass,
      emoji: PLAYER_COLORS[i].emoji,
    }));
    onStart(players);
  };

  const ocidMap = [
    "setup.item.1",
    "setup.item.2",
    "setup.item.3",
    "setup.item.4",
  ] as const;
  const inputOcidMap = [
    "setup.input.1",
    "setup.input.2",
    "setup.input.3",
    "setup.input.4",
  ] as const;
  const deleteOcidMap = [
    "setup.delete_button.1",
    "setup.delete_button.2",
    "setup.delete_button.3",
    "setup.delete_button.4",
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-game-lightbg">
      <StringLights />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="text-4xl mb-2">👥</div>
            <h2 className="text-3xl font-black text-game-navy">
              Players Setup
            </h2>
            <p className="text-muted-foreground font-medium mt-1">
              2 से 4 खिलाड़ी जोड़ें 🎮
            </p>
          </div>

          <div className="space-y-3 mb-6">
            <AnimatePresence>
              {names.map((name, i) => (
                <motion.div
                  key={SLOT_IDS[i]}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 20, opacity: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl shadow-game p-4 flex items-center gap-4"
                  data-ocid={ocidMap[i]}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-inner flex-shrink-0"
                    style={{
                      background: `${PLAYER_COLORS[i].color}22`,
                      border: `3px solid ${PLAYER_COLORS[i].color}`,
                    }}
                  >
                    {PLAYER_COLORS[i].emoji}
                  </div>

                  <Input
                    data-ocid={inputOcidMap[i]}
                    value={name}
                    onChange={(e) => updateName(i, e.target.value)}
                    placeholder={`Player ${i + 1} ka naam`}
                    className="flex-1 font-semibold text-base border-0 bg-game-lightbg rounded-xl focus-visible:ring-2"
                    maxLength={20}
                  />

                  {names.length > 2 && (
                    <button
                      type="button"
                      data-ocid={deleteOcidMap[i]}
                      onClick={() => removePlayer(i)}
                      className="text-muted-foreground hover:text-game-red transition-colors p-1"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {names.length < 4 && (
            <button
              type="button"
              data-ocid="setup.secondary_button"
              onClick={addPlayer}
              className="w-full border-2 border-dashed border-game-blue text-game-blue rounded-2xl py-3 flex items-center justify-center gap-2 font-bold hover:bg-blue-50 transition-colors mb-6"
            >
              <Plus size={20} /> Player जोड़ें
            </button>
          )}

          <div className="flex gap-3">
            <Button
              data-ocid="setup.cancel_button"
              variant="outline"
              onClick={onBack}
              className="flex-1 rounded-full font-bold py-6"
            >
              ← Back
            </Button>
            <Button
              data-ocid="setup.submit_button"
              onClick={handleStart}
              className="flex-[2] rounded-full font-black py-6 bg-game-orange hover:bg-game-orange text-white border-0 shadow-game text-lg transition-transform hover:scale-105"
            >
              Start Game <ArrowRight size={20} className="ml-2" />
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

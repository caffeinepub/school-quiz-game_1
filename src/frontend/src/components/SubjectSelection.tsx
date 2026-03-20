import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { type Player, SUBJECT_INFO, type Subject } from "../types/game";
import { StringLights } from "./StringLights";

interface Props {
  players: Player[];
  onSelect: (subject: Subject) => void;
  onBack: () => void;
}

export function SubjectSelection({ players, onSelect, onBack }: Props) {
  return (
    <div className="min-h-screen flex flex-col bg-game-lightbg">
      <StringLights />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-lg"
        >
          <div className="flex justify-center gap-3 mb-8 flex-wrap">
            {players.map((p) => (
              <div
                key={p.name}
                className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-xs border border-border"
              >
                <span className="text-xl">{p.emoji}</span>
                <span className="font-bold text-sm text-foreground">
                  {p.name}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <div className="text-4xl mb-2">📖</div>
            <h2 className="text-3xl font-black text-game-navy">Subject चुनें</h2>
            <p className="text-muted-foreground font-medium mt-1">
              कौन सा विषय खेलना है? 🤔
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            {Object.entries(SUBJECT_INFO).map(([key, info], idx) => (
              <motion.button
                key={key}
                type="button"
                data-ocid={`subject.button.${idx + 1}` as any}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelect(key as Subject)}
                className={`${info.bg} rounded-2xl p-5 flex flex-col items-center gap-3 shadow-game border border-white transition-shadow hover:shadow-xl`}
              >
                <span className="text-4xl">{info.emoji}</span>
                <span
                  className={`font-black text-sm ${info.color} text-center leading-tight`}
                >
                  {info.label}
                </span>
              </motion.button>
            ))}
          </div>

          <Button
            data-ocid="subject.cancel_button"
            variant="outline"
            onClick={onBack}
            className="w-full rounded-full font-bold py-6"
          >
            ← Back
          </Button>
        </motion.div>
      </main>
    </div>
  );
}

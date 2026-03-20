import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { StringLights } from "./StringLights";

interface Props {
  onPlay: () => void;
}

export function HomeScreen({ onPlay }: Props) {
  return (
    <div className="min-h-screen flex flex-col bg-game-lightbg">
      <StringLights />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 text-center">
        {/* Logo / Title */}
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-6"
        >
          <div className="text-5xl mb-3">🏫</div>
          <h1
            className="text-5xl md:text-6xl font-black text-game-navy leading-tight"
            style={{ letterSpacing: "-1px" }}
          >
            School
            <span className="text-game-orange"> Quiz</span>
          </h1>
          <p className="text-xl font-bold text-game-blue mt-1">Blast! 🎯</p>
        </motion.div>

        {/* Classroom Illustration */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative mb-8"
        >
          <div
            className="rounded-3xl overflow-hidden shadow-game"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.38 0.08 165) 0%, oklch(0.32 0.07 165) 100%)",
              width: 320,
              height: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              border: "4px solid oklch(0.30 0.06 165)",
            }}
          >
            {/* Chalkboard */}
            <div className="text-white text-center px-6">
              <p className="text-2xl font-black mb-2">📝 कौन बनेगा</p>
              <p className="text-3xl font-black text-yellow-300">
                QUIZ CHAMPION?
              </p>
              <div className="flex justify-center gap-3 mt-4">
                <span className="text-2xl">🦁</span>
                <span className="text-2xl">🐯</span>
                <span className="text-2xl">🐻</span>
                <span className="text-2xl">🦊</span>
              </div>
            </div>
            {/* Chalk dust line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-1.5 opacity-30"
              style={{ background: "white" }}
            />
          </div>
          {/* Decorative dots */}
          <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-game-yellow shadow-md flex items-center justify-center text-sm">
            ⭐
          </div>
          <div className="absolute -bottom-3 -left-3 w-8 h-8 rounded-full bg-game-red shadow-md flex items-center justify-center text-sm">
            🔥
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg font-semibold text-muted-foreground mb-4 max-w-sm"
        >
          अपने दोस्तों के साथ मिलकर quiz खेलो 📚✏️
        </motion.p>

        {/* Subjects preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-2 flex-wrap justify-center mb-8"
        >
          {[
            { e: "🧮", l: "Math" },
            { e: "🔬", l: "Science" },
            { e: "🏛️", l: "History" },
            { e: "📚", l: "English" },
            { e: "🌍", l: "GK" },
          ].map((s) => (
            <div
              key={s.l}
              className="bg-white rounded-full px-3 py-1.5 shadow-xs border border-border text-sm font-semibold text-foreground flex items-center gap-1.5"
            >
              <span>{s.e}</span> {s.l}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
        >
          <Button
            data-ocid="home.primary_button"
            onClick={onPlay}
            className="pulse-ring text-xl font-black px-12 py-6 rounded-full bg-game-orange hover:bg-game-orange text-white shadow-game border-0 transition-transform hover:scale-105"
            style={{ fontSize: 22, minWidth: 220 }}
          >
            🚀 PLAY NOW
          </Button>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-4 mt-8 flex-wrap justify-center"
        >
          <span className="text-sm text-muted-foreground">✅ 2-4 Players</span>
          <span className="text-sm text-muted-foreground">✅ Offline Mode</span>
          <span className="text-sm text-muted-foreground">✅ 5 Subjects</span>
          <span className="text-sm text-muted-foreground">✅ 10 Questions</span>
        </motion.div>
      </main>

      <footer className="text-center py-4 text-xs text-muted-foreground">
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

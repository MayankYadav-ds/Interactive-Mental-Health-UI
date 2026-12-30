import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Zap, Clock, PlayCircle } from "lucide-react";

const BREATHING_PATTERNS = {
  box: {
    name: "Box Breathing",
    inhale: 4, hold1: 4, exhale: 4, hold2: 4,
    description: "Inhale for 4, hold for 4, exhale for 4, hold for 4. Great for focus and calm.",
  },
  fourSevenEight: {
    name: "4-7-8 Breathing",
    inhale: 4, hold1: 7, exhale: 8, hold2: 0,
    description: "Inhale for 4, hold for 7, exhale for 8. Natural tranquilizer for the nervous system.",
  },
};

export default function Breathing() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [pattern, setPattern] = useState<keyof typeof BREATHING_PATTERNS>("box");
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "hold2">("inhale");
  const [count, setCount] = useState(0);
  const [totalCycles] = useState(4);
  const [timerRef, setTimerRef] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    mq.addEventListener("change", (e) => setReducedMotion(e.matches));
    return () => mq.removeEventListener("change", (e) => setReducedMotion(e.matches));
  }, []);

  // Cycle logic
  const cyclePhases = [
    { label: "Inhale", duration: BREATHING_PATTERNS[pattern].inhale, color: "from-[var(--color-ink)]" },
    { label: "Hold", duration: BREATHING_PATTERNS[pattern].hold1, color: "to-[var(--color-clay)]" },
    { label: "Exhale", duration: BREATHING_PATTERNS[pattern].exhale, color: "from-[var(--color-clay)]" },
    { label: "Hold", duration: BREATHING_PATTERNS[pattern].hold2, color: "to-[var(--color-ink)]" },
  ];

  const phaseDurations = cyclePhases.map(p => p.duration);

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;

    const maxCycles = totalCycles;

    const interval = setInterval(() => {
      setCount(prev => prev + 1);

      if (count >= maxCycles * phaseDurations.reduce((a, b) => a + b, 0)) {
        clearInterval(interval);
        setIsPlaying(false);
        setPhase("inhale");
        setCount(0);
        return;
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, pattern, totalCycles, reducedMotion, count]);

  // Animation loop for the breathing circle
  const animate = () => {
    if (reducedMotion) return;

    const durations = phaseDurations;
    const total = durations.reduce((a, b) => a + b, 0);

    let elapsed = count % total;
    let currentPhaseIndex = 0;
    let accumulated = 0;

    for (let i = 0; i < durations.length; i++) {
      accumulated += durations[i];
      if (elapsed < accumulated) {
        currentPhaseIndex = i;
        break;
      }
    }

    setPhase(currentPhaseIndex as any);
  };

  useEffect(() => {
    if (reducedMotion) return;
    const raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [count, reducedMotion]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (isPlaying) {
      cancelAnimationFrame(timerRef!);
      setTimerRef(null);
    } else {
      setTimerRef(requestAnimationFrame(animate));
    }
  };

  const startExercise = () => {
    setIsPlaying(true);
    setCount(0);
    setPhase("inhale");
  };

  const patterns = [
    { key: "box", label: "Box Breathing", color: "from-[var(--color-ink)] to-[var(--color-clay)]" },
    { key: "fourSevenEight", label: "4-7-8 Breathing", color: "from-[var(--color-clay)] to-[var(--color-ink)]" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* Header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-paper)]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container-wide flex items-center justify-between px-4 py-3">
          <h1 className="font-serif font-bold text-xl text-[var(--color-ink)]">
            Breathing Exercise
          </h1>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={togglePlay} className="p-2">
              {isPlaying ? <Clock className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
            </Button>
            <span className="text-sm text-[var(--color-text-muted)]">
              {isPlaying ? "Running..." : "Paused"}
            </span>
          </div>
        </div>
      </header>

      <main className="pt-6">
        <Tabs className="max-w-xl mx-auto space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="patterns">Patterns</TabsTrigger>
            <TabsTrigger value="info">Info</TabsTrigger>
          </TabsList>

          <TabsContent value="patterns" className="p-6">
            <Card>
              <CardHeader>
                <CardTitle>Choose a pattern</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(BREATHING_PATTERNS).map(([key, pattern]) => (
                  <Button
                    key={key}
                    variant={key === pattern ? "default" : "outline"}
                    size="lg"
                    className="w-full text-left justify-start"
                    onClick={() => setPattern(key as any)}
                  >
                    <div className={`w-8 h-8 rounded bg-${key === 'box' ? 'green-500' : 'blue-500'} flex items-center justify-center text-white mr-3`}>
                      {key === 'box' ? <Heart /> : <Zap />}
                    </div>
                    <span>
                      {pattern.name}
                      <br />
                      <span className="text-xs text-[var(--color-text-muted)]">
                        {pattern.description}
                      </span>
                    </span>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="info" className="p-6">
            <Card>
              <CardHeader>
                <CardTitle>About breathing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[var(--color-text)] mb-4">
                  Conscious breathing is one of the most effective ways to regulate
                  your nervous system. Both patterns below activate the
                  parasympathetic response, helping reduce stress and anxiety.
                </p>

                <details className="bg-[var(--color-paper)] rounded-lg p-4 my-4">
                  <summary className="font-medium cursor-pointer">
                    Box Breathing (4-4-4-4)
                  </summary>
                  <p className="text-sm mt-2 text-[var(--color-text-muted)]">
                    Inhale for 4 counts, hold for 4, exhale for 4, hold for 4.
                    Used by Navy SEALs and athletes to stay calm under pressure.
                  </p>
                </details>

                <details className="bg-[var(--color-paper)] rounded-lg p-4 my-4">
                  <summary className="font-medium cursor-pointer">
                    4-7-8 Breathing
                  </summary>
                  <p className="text-sm mt-2 text-[var(--color-text-muted)]">
                    Inhale for 4, hold for 7, exhale for 8. A natural tranquilizer
                    that helps you fall asleep faster and reduces anxiety.
                  </p>
                </details>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Breathing visual */}
        <motion.div
          className="max-w-xl mx-auto"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
        >
          <Card className="p-6 border-0">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3">
                <svg
                  className={`w-14 h-14 text-[var(--color-clay)] ${phase === 0 || phase === 2 ? "group-hover:scale-110 transition-transform" : ""}`}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  />
                </svg>
                Breathing Circle
              </CardTitle>
            </CardHeader>

            <CardContent className="p-8">
              <div className="relative">
                <div
                  className={`absolute inset-0 rounded-full ${reducedMotion ? "" : `animate-spin ${reducedMotion ? "" : phase === 0 || phase === 2 ? "spin-in" : "spin"}`}`}
                  style={{ border: `4px solid ${cyclePhases[phase]?.color || "currentColor"} ${phase === 1 || phase === 3 ? "var(--color-clay)" : "initial"}` }}
                >
                  <div
                    className={`absolute inset-0 rounded-full ${reducedMotion ? "" : `bg-${phase === 0 || phase === 2 ? "var(--color-ink)" : "var(--color-clay)"} opacity-20`}`}
                  ></div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 pt-8">
                <span className={`text-3xl font-serif font-bold text-[var(--color-ink)] ${reducedMotion ? "" : `animate-pulse`}`}>
                  {cyclePhases[phase]?.label || "Inhale"}
                </span>

                <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
                  {cyclePhases[phase]?.duration ?? 0} {'sec'}
                </div>

                <Button
                  onClick={startExercise}
                  disabled={isPlaying}
                  className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] rounded-lg py-2.5 text-sm font-medium hover:scale-95 transition-transform"
                >
                  {isPlaying ? "Stop" : "Start Exercise"}
                </Button>

                <div className="mt-4 flex flex-wrap gap-2">
                  {patterns.map((p) => (
                    <Button
                      key={p.key}
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setPattern(p.key as any);
                        if (!isPlaying) startExercise();
                      }}
                    >
                      {p.label}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}

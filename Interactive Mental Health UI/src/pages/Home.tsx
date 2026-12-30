import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Clock,
} from "lucide-react";

/* Scroll-reveal hook ------------------------------------------------------- */
function useReveal() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );
    const el = document.querySelector("[data-reveal]");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return visible;
}

export default function Home() {
  const [mood, setMood] = useState<number | null>(null);
  const revealed = useReveal();

  const moodLevels = [
    { value: 1, label: "Awful" },
    { value: 2, label: "Low" },
    { value: 3, label: "Okay" },
    { value: 4, label: "Good" },
    { value: 5, label: "Great" },
  ];

  const handleMood = (value: number) => {
    setMood(value);
  };

  return (
    <div className="min-h-screen relative z-0">
      {/* Hero section */}
      <section className="relative section px-4 pt-20 lg:pt-32">
        <div className="container-wide">
          <div
            data-reveal
            className={`reveal ${
              revealed ? "visible" : ""
            } mb-12 lg:mb-20 max-w-2xl`}
          >
            <Badge variant="secondary" className="inline-block mb-4">
              Sample data — demo only
            </Badge>
            <h1 className="mb-6">
              A quiet space to check in with yourself.
            </h1>
            <p className="text-lg text-[var(--color-text-muted)] mb-10 leading-relaxed">
              Track your mood, write in your journal, or take a few conscious
              breaths. Everything stays on your device — nothing is sent to a
              server.
            </p>
            <Button
              size="lg"
              className="w-full lg:w-auto"
              onClick={() => {}}
            >
              Start here
            </Button>
          </div>
        </div>
      </section>

      {/* Quick mood check-in */}
      <section className="section section-dense border-t border-[var(--color-border)]">
        <div className="container-wide">
          <div className="grid items-start lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="mb-6">How are you feeling right now?</h2>
              <p className="text-[var(--color-text-muted)] mb-8">
                Pick one level. Your answer is saved locally on this device.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                {moodLevels.map((level) => {
                  const isSelected = mood === level.value;
                  return (
                    <Button
                      key={level.value}
                      variant={isSelected ? "default" : "outline"}
                      size="lg"
                      className="flex-1 text-left justify-start font-sans"
                      onClick={() => handleMood(level.value)}
                    >
                      {level.value}. {level.label}
                    </Button>
                  );
                })}
              </div>
              {mood && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-clay-soft)] text-[var(--color-ink)]"
                >
                  <span className="font-semibold">Thanks.</span>{" "}
                  Level {mood} of 5 noted. Your entry is saved locally.
                </motion.div>
              )}
            </div>

            <div className="lg:col-span-7">
              <Card className="p-8">
                <CardHeader>
                  <CardTitle>Today at a glance</CardTitle>
                  <CardDescription>
                    Sample data — replace with your own entries over time.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 pt-4">
                  <div className="flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)]">
                    <Heart className="w-6 h-6 text-[var(--color-ink-soft)]" />
                    <span className="text-sm font-semibold text-[var(--color-text)]">
                      {mood || "—"}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      Today&rsquo;s mood
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-paper)]">
                    <Clock className="w-6 h-6 text-[var(--color-ink-soft)]" />
                    <span className="text-sm font-semibold text-[var(--color-text)]">
                      —
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)]">
                      Journal entries
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

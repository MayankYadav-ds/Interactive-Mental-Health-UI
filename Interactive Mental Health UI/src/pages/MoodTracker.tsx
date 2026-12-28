import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useReveal } from "@/hooks/use-reveal";
import {
  Calendar,
  Sun,
  Moon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

/* Sample data — 5-level scale, converted from original 10-level entries */
const MOOD_HISTORY = [
  { date: "2024-01-07", mood: 5, note: "Had a productive study session" },
  { date: "2024-01-06", mood: 3, note: "Feeling okay, a bit tired from exams" },
  { date: "2024-01-05", mood: 4, note: "Good day overall" },
  { date: "2024-01-04", mood: 2, note: "Neutral day, nothing special happened" },
  { date: "2024-01-03", mood: 5, note: "Fantastic day! Got good news" },
];

const MOOD_LEVELS = [
  { value: 1, label: "Very Low" },
  { value: 2, label: "Low" },
  { value: 3, label: "Okay" },
  { value: 4, label: "Good" },
  { value: 5, label: "Great" },
];

export default function MoodTracker() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [moodNote, setMoodNote] = useState("");
  const [selectedDate] = useState<Date>(new Date());

  const { visible: reveal } = useReveal();
  const [isDark, setIsDark] = useState(false);

  // Toggle theme
  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const saveMoodEntry = () => {
    if (selectedMood) {
      // Save to localStorage
      const entries = JSON.parse(
        localStorage.getItem("mood-history") || "[]"
      );
      entries.unshift({ date: selectedDate.toISOString().split("T")[0], mood: selectedMood, note: moodNote });
      localStorage.setItem("mood-history", JSON.stringify(entries));
      setSelectedMood(null);
      setMoodNote("");
    }
  };

  const loadHistory = () => {
    const stored = localStorage.getItem("mood-history");
    if (stored) {
      MOOD_HISTORY.length = 0;
      JSON.parse(stored).forEach((e: any) => {
        MOOD_HISTORY.push({ date: e.date, mood: e.mood, note: e.note });
      });
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // Insight: weekly average and trend
  const getStats = () => {
    if (MOOD_HISTORY.length === 0) return { avg: "—", trend: "stable" };
    const moods = MOOD_HISTORY.map((e) => e.mood);
    const avg = (moods.reduce((a: number, b: number) => a + b, 0) / moods.length).toFixed(1);
    // Compare last 3 vs previous 3
    const recent = moods.slice(0, 3);
    const prior = moods.slice(3, 6);
    const trend =
      recent.reduce((a: number, b: number) => a + b, 0) / recent.length >
      prior.reduce((a: number, b: number) => a + b, 0) / prior.length
        ? "improving"
        : recent.reduce((a: number, b: number) => a + b, 0) / recent.length <
          prior.reduce((a: number, b: number) => a + b, 0) / prior.length
          ? "declining"
          : "stable";
    return { avg, trend };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* Header with theme toggle */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-paper)]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container-wide flex items-center justify-between px-4 py-3">
          <h1 className="font-serif font-bold text-xl text-[var(--color-ink)]">
            Mood Tracker
          </h1>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="p-2">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-6">
        <Tabs defaultValue="track" className="space-y-6 max-w-2xl mx-auto">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="track">Track</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          {/* --- Track Tab --- */}
          <TabsContent value="track" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className={`reveal ${reveal ? "visible" : ""}`}
            >
              <Card>
                <CardHeader>
                  <CardTitle>How are you feeling?</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-6">
                    {MOOD_LEVELS.map((level) => {
                      const isSelected = selectedMood === level.value;
                      return (
                        <Button
                          key={level.value}
                          variant={isSelected ? "default" : "outline"}
                          size="lg"
                          className="flex-1 text-center rounded-lg"
                          onClick={() => setSelectedMood(level.value)}
                        >
                          {level.value}
                        </Button>
                      );
                    })}
                  </div>

                  {selectedMood && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Add a note about your mood (optional)
                        </label>
                        <Textarea
                          placeholder="What's contributing to how you feel today?"
                          value={moodNote}
                          onChange={(e) => setMoodNote(e.target.value)}
                          className="bg-[var(--color-paper)] border border-[var(--color-border)] rounded-md px-3 py-2 text-sm"
                        />
                      </div>

                      <Button
                        onClick={saveMoodEntry}
                        className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] rounded-lg py-3 text-sm font-medium hover:scale-95 transition-transform"
                      >
                        <Badge
                          variant="secondary"
                          className="mr-2 w-4 h-4 inline-block"
                        >
                          {selectedMood}/5
                        </Badge>
                        Save Mood Entry
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Calendar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className={`reveal ${reveal ? "visible" : ""}`}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" /> Select Date
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4">
                    {/* Simple date grid - 7 days */}
                    <div className="grid grid-cols-7 gap-2 text-center pt-2">
                      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                        <div
                          key={day}
                          className="text-xs text-[var(--color-text-muted)]"
                        >
                          {day}
                        </div>
                      ))}
                    </div>
                    {/* Today + 6 preceding */}
                    <div className="grid grid-cols-7 gap-2 pt-2 mt-2">
                      {/* Simplified: show today only, gray out rest */}
                      {[...Array(7)].map((_, i) => {
                        const date = new Date();
                        date.setDate(date.getDate() - i);
                        const isToday =
                          i === 0 &&
                          date.getDate() === new Date().getDate() &&
                          date.getMonth() === new Date().getMonth();
                        return (
                          <div
                            key={i}
                            className={`p-2 rounded-md text-center text-xs ${
                              isToday
                                ? "bg-[var(--color-clay-soft)] text-[var(--color-ink)]"
                                : "bg-muted/30 text-[var(--color-text-muted)]"
                            }`}
                          >
                            {date.getDate()}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* --- History Tab --- */}
          <TabsContent value="history" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`reveal ${reveal ? "visible" : ""}`}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Mood History</CardTitle>
                </CardHeader>
                <CardContent>
                  {MOOD_HISTORY.length === 0 && (
                    <p className="text-muted text-center py-8">
                      No entries yet. Track your mood to see history here.
                    </p>
                  )}
                  {MOOD_HISTORY.map((entry, index) => {
                    const level = MOOD_LEVELS.find((l) => l.value === entry.mood);
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08, duration: 0.4 }}
                        className="flex items-start gap-3 p-4 rounded-lg bg-[var(--color-paper)]"
                      >
                        <div
                          className={`w-10 h-10 rounded-full bg-[var(--color-clay)] flex items-center justify-center text-white ${level
                            ? `font-medium`
                            : ""}`}
                        >
                          {level ? level.value : "—"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">{level?.label || "—"}</p>
                            <Badge variant="outline" className="text-xs">
                              {entry.mood}/5
                            </Badge>
                            <span className="text-xs text-[var(--color-text-muted)]">
                              {entry.date}
                            </span>
                          </div>
                          <p className="text-sm text-[var(--color-text-muted)]">
                            {entry.note}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* --- Insights Tab --- */}
          <TabsContent value="insights" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className={`reveal ${reveal ? "visible" : ""}`}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" /> Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {stats.avg !== "—" ? (
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-[var(--color-clay-soft)] text-[var(--color-ink)]">
                        <p className="text-sm font-medium mb-1">
                          Average Mood
                        </p>
                        <p className="text-2xl font-bold">{stats.avg}/5</p>
                      </div>
                      <Progress
                        value={Number(stats.avg)}
                        className="mb-4"
                        max={5}
                      />
                      <div className="flex items-center justify-between text-sm text-[var(--color-text-muted)]">
                        <span>Trend: <strong>{stats.trend}</strong></span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-center py-8 text-muted">
                      Start tracking your mood to see insights here.
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Weekly Patterns</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-7 gap-1 pt-2">
                    {[...Array(7)].map((_, i) => {
                      const dayIndex = (6 + i) % 7; // Sun = 0, Mon = 1, etc.
                      const dayEntries = MOOD_HISTORY.filter(
                        (e) =>
                          new Date(e.date).getDay() === dayIndex
                      );
                      const avg =
                        dayEntries.length > 0
                          ? (dayEntries.reduce(
                              (a: number, b: number) => a + b.mood,
                              0
                            ) / dayEntries.length)
                          : 0;
                      return (
                        <div
                          key={i}
                          className={`p-1 rounded-md text-center text-xs ${i === 0 ? "bg-[var(--color-clay-soft)]" : ""}`}>
                          {["S", "M", "T", "W", "T", "F", "S"][i]}:{Math.round(avg)}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

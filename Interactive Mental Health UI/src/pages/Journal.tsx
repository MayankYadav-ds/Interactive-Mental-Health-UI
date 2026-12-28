import { useState, useEffect } from "react";
import { motion } from "motion/react";

import { useReveal } from "@/hooks/use-reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
} from "lucide-react";

const JOURNAL_PROMPTS = [
  "What's weighing on your mind right now?",
  "What small thing made you smile today?",
  "What are you grateful for right this moment?",
  "What do you need more of in your life?",
  "Write about a time you felt at peace.",
  "What's one thing you can do for yourself today?",
];

export default function Journal() {
  const { visible: reveal } = useReveal();
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const [prompts, setPrompts] = useState<{
    id: string;
    prompt: string;
    text: string;
    created: string;
    edited: boolean;
  }[]>([]);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("journal-entries");
    if (stored) {
      setPrompts(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("journal-entries", JSON.stringify(prompts));
  }, [prompts]);

  const addEntry = (promptId: string) => {
    const existing = prompts.find((p) => p.id === promptId);
    if (existing) {
      existing.edited = true;
    } else {
      const newEntry = {
        id: promptId,
        prompt: JOURNAL_PROMPTS.find((p) => p === promptId) || promptId,
        text: "",
        created: new Date().toISOString().split("T")[0],
        edited: false,
      };
      setPrompts((prev) => [newEntry, ...prev]);
    }
  };

  const deleteEntry = (id: string) => {
    if (window.confirm("Delete this journal entry?")) {
      setPrompts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const editEntry = (id: string) => {
    const entry = prompts.find((p) => p.id === id);
    if (entry && !entry.edited) {
      const newText = window.prompt("Edit your entry:", entry.text);
      if (newText !== null && newText.trim()) {
        entry.text = newText.trim();
        entry.edited = true;
        // Re-set state to trigger re-render with edit flag
        setPrompts([...prompts]);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* Header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-paper)]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container-wide flex items-center justify-between px-4 py-3">
          <h1 className="font-serif font-bold text-xl text-[var(--color-ink)]">
            Journal
          </h1>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="p-2">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-6 max-w-2xl mx-auto">
        {/* Prompt selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`reveal ${reveal ? "visible" : ""}`}
        >
          <Card className="mb-6 p-4">
            <CardHeader>
              <CardTitle>Choose a prompt</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {JOURNAL_PROMPTS.map((prompt) => {
                const entry = prompts.find((p) => p.prompt === prompt);
                const hasEntry = !!entry;
                return (
                  <Button
                    key={prompt}
                    variant={hasEntry ? "outline" : "default"}
                    size="lg"
                    className="w-full text-left justify-start"
                    onClick={() => addEntry(prompt)}
                  >
                    <span className="font-medium">{prompt}</span>
                    {hasEntry && (
                      <Badge variant="secondary" className="ml-3 text-xs">
                        {entry?.edited ? "edited" : ""}
                      </Badge>
                    )}
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </motion.div>

        {/* Journal entries list */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className={`reveal ${reveal ? "visible" : ""}`}
        >
          <Card>
            <CardHeader>
              <CardTitle>Your entries</CardTitle>
            </CardHeader>
            <CardContent>
              {prompts.length === 0 && (
                <p className="text-muted text-center py-8">
                  Start with a prompt above to begin journaling.
                </p>
              )}
              {prompts.map((entry) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: entry.id.length * 0.02 }}
                  className="p-4 rounded-lg bg-[var(--color-paper)] my-3"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded bg-[var(--color-clay)] flex items-center justify-center flex-shrink-0 text-sm font-medium text-[var(--color-ink)]`}>
                      {entry.edited ? "E" : "N"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm text-[var(--color-ink)]">
                          {entry.prompt}
                        </h4>
                        {entry.edited && (
                          <Badge variant="secondary" className="text-xs">
                            edited
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-[var(--color-text-muted)] lines-3">
                        {entry.text || "—"}
                      </p>
                    </div>
                    <div className="flex flex-1 gap-2 justify-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs py-1 px-2"
                        onClick={() => editEntry(entry.id)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="text-xs py-1 px-2"
                        onClick={() => deleteEntry(entry.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Add new entry without prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`reveal ${reveal ? "visible" : ""}`}
        >
          <Card className="mt-6 p-4">
            <CardHeader>
              <CardTitle>Free write</CardTitle>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                size="lg"
                className="w-full text-left justify-start"
                onClick={() => addEntry("free-write")}
              >
                <Plus className="w-4 h-4 mr-2" /> Start free write
              </Button>
              <p className="text-xs text-[var(--color-text-muted)] mt-2">
                Your entry will be saved locally and can be edited or deleted later.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}

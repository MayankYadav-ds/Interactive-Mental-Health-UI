import { AnimatePresence, motion } from "motion/react";
import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { id: "home", label: "Home", path: "/" },
  { id: "mood", label: "Mood", path: "/mood" },
  { id: "journal", label: "Journal", path: "/journal" },
  { id: "breathing", label: "Breathing", path: "/breathing" },
  { id: "help", label: "Help", path: "/help" },
];

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen"
        >
          {/* Desktop: left sidebar */}
          <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 lg:z-20 lg:border-r lg:border-[var(--color-border)]">
            <div className="flex flex-col h-full py-8 px-6">
              <div className="flex items-center gap-3 mb-12">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-ink)] flex items-center justify-center">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <span className="font-serif font-bold text-xl text-[var(--color-ink)] tracking-tight">
                  MindJournal
                </span>
              </div>

              <nav className="flex-1 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Button
                      key={item.id}
                      variant={isActive ? "default" : "ghost"}
                      size="lg"
                      className="w-full justify-start text-left"
                      onClick={() => {}}
                    >
                      {item.label}
                    </Button>
                  );
                })}
              </nav>

              <div className="mt-auto pt-6 border-t border-[var(--color-border)]">
                <p className="text-xs text-[var(--color-text-muted)] mb-4">
                  Demo data — no real backend
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Sign out
                </Button>
              </div>
            </div>
          </aside>

          {/* Main content area */}
          <main className="lg:pl-72">
            {/* Top bar - mobile only */}
            <div className="lg:hidden flex items-center justify-between px-4 py-4 bg-[var(--color-paper)] border-b border-[var(--color-border)] sticky top-0 z-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="mr-2"
              >
                ☰
              </Button>
              <span className="font-serif font-bold text-lg text-[var(--color-ink)]">
                MindJournal
              </span>
              <div className="w-8" />
            </div>

            <div className="container-wide min-h-[calc(100vh-64px)]">
              <Outlet />
            </div>
          </main>

          {/* Mobile bottom navigation */}
          <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--color-border)] bg-[var(--color-paper)]">
            <div className="flex justify-around items-center h-16 px-4">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    size="icon"
                    className="rounded-full p-2"
                    onClick={() => {}}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </div>
          </nav>

          {/* Mobile menu overlay */}
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="fixed inset-y-0 right-0 z-50 w-[280px] bg-[var(--color-paper)] border-l border-[var(--color-border)] lg:hidden"
              >
                <div className="p-6">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mb-6 w-full justify-start"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Close
                  </Button>
                  <nav className="space-y-2">
                    {NAV_ITEMS.map((item) => {
                      const isActive = location.pathname === item.path;
                      return (
                        <Button
                          key={item.id}
                          variant={isActive ? "default" : "ghost"}
                          size="lg"
                          className="w-full justify-start text-left"
                          onClick={() => {}}
                        >
                          {item.label}
                        </Button>
                      );
                    })}
                  </nav>
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

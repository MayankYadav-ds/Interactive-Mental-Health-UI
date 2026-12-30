import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Phone, Sun, Moon } from "lucide-react";

const EMERGENCY_CONTACTS = [
  {
    name: "Tele-MANAS",
    number: "14416",
    description: "National mental health helpline, 24/7, free, in English + 20 Indian languages",
    type: "helpline",
    website: "telemanas.mohfw.gov.in",
    icon: Shield,
    color: "from-[var(--color-clay)] to-[var(--color-sage-soft)]",
  },
  {
    name: "Emergency Services (112)",
    number: "112",
    description: "Pan-India emergency number for Police, Fire, and Ambulance",
    type: "emergency",
    website: "112.gov.in",
    icon: Phone,
    color: "from-[var(--color-destructive)] to-[var(--color-destructive-soft)]",
  },
];

export default function Help() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* Header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-paper)]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container-wide flex items-center justify-between px-4 py-3">
          <h1 className="font-serif font-bold text-xl text-[var(--color-ink)]">
            Get Help
          </h1>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="p-2">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="reveal"
        >
          <Card>
            <CardHeader>
              <CardTitle>You are not alone</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[var(--color-text)] text-lg mb-6">
                If you're in distress or need support, help is available right now.
                All numbers below are toll-free and operational 24/7.
              </p>
            </CardContent>
          </Card>

          {/* Emergency cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 mb-8">
            {EMERGENCY_CONTACTS.map((contact) => (
              <motion.div
                key={contact.name}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: EMERGENCY_CONTACTS.indexOf(contact) * 0.1, duration: 0.5 }}
                className="p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-paper)] hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br {contact.color} flex items-center justify-center mb-4">
                  {contact.icon && <contact.icon className="w-6 h-6 text-[var(--color-paper)]" />}
                </div>

                <h3 className="font-serif font-bold text-[var(--color-ink)] text-lg mb-1">
                  {contact.name}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] mb-3">
                  {contact.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[var(--color-ink)]">
                      {contact.number}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs py-1 px-3"
                    onClick={() => window.location.href = contact.website}
                  >
                    {contact.website}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Always reachable section */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[var(--color-clay)]" /> Always reachable
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[var(--color-text)] mb-4">
                If this is a crisis and you need immediate help:
              </p>

              <div className="bg-[var(--color-destructive-soft)] border border-[var(--color-destructive)] rounded-lg p-4 my-4">
                <p className="text-[var(--color-destructive)] font-semibold text-lg">
                  Call 112 immediately
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  for Police, Fire, or Ambulance across India
                </p>
              </div>

              <p className="text-[var(--color-text-muted)] text-sm">
                Save these numbers in your phone. Share them with friends who may
                need them. You are not alone — there is always someone who can
                help.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}

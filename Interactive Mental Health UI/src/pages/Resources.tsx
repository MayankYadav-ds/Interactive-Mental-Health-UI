import { useState } from "react";
import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useReveal } from "@/hooks/use-reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Video,
  Headphones,
  Search,
  Clock,
  Bookmark,
  Users,
} from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All Resources" },
  { id: "anxiety", label: "Anxiety" },
  { id: "stress", label: "Stress Management" },
  { id: "sleep", label: "Sleep" },
  { id: "motivation", label: "Motivation" },
];

const ARTICLES = [
  {
    id: 1,
    title: "Understanding and Managing Academic Anxiety",
    description: "Learn effective strategies to cope with test anxiety and academic pressure.",
    category: "anxiety",
    readTime: 8,
    popularity: 142,
    tags: ["anxiety", "academic", "coping"],
  },
  {
    id: 2,
    title: "The Science of Better Sleep for Students",
    description: "Evidence-based techniques to improve your sleep quality and academic performance.",
    category: "sleep",
    readTime: 12,
    popularity: 89,
    tags: ["sleep", "health", "productivity"],
  },
  {
    id: 3,
    title: "Building Resilience During Challenging Times",
    description: "Develop mental strength and bounce back from setbacks with proven strategies.",
    category: "stress",
    readTime: 10,
    popularity: 267,
    tags: ["resilience", "mindset", "growth"],
  },
  {
    id: 4,
    title: "Finding Your Inner Motivation",
    description: "Discover what drives you and how to maintain motivation during difficult periods.",
    category: "motivation",
    readTime: 6,
    popularity: 156,
    tags: ["motivation", "goals", "purpose"],
  },
];

export default function Resources() {
  const { visible: reveal } = useReveal();
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredArticles = ARTICLES.filter(
    (article) =>
      (activeCategory === "all" || article.category === activeCategory) &&
      (article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* Header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-paper)]/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container-wide flex items-center justify-between px-4 py-3">
          <h1 className="font-serif font-bold text-xl text-[var(--color-ink)]">
            Self-Help Resources
          </h1>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="p-2">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`reveal ${reveal ? "visible" : ""}`}
        >
          <div className="mb-6 space-y-4">
            <div>
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-[var(--color-paper)] backdrop-blur-sm rounded-md border border-[var(--color-border)] w-full"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category.id)}
                  className={`py-2 px-4 rounded-md text-sm`}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          <Tabs defaultValue="articles" className="space-y-6">
            <TabsList className="bg-white/60 backdrop-blur-sm">
              <TabsTrigger value="articles" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Articles
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center gap-2">
                <Video className="w-4 h-4" /> Videos
              </TabsTrigger>
              <TabsTrigger value="audio" className="flex items-center gap-2">
                <Headphones className="w-4 h-4" /> Audio Guides
              </TabsTrigger>
            </TabsList>

            <TabsContent value="articles" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredArticles.map((article) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card className="bg-white/60 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                      <div className="relative h-48 overflow-hidden">
                        {/* Placeholder image - would use Unsplash in production */}
                        <div
                          className="absolute top-3 right-3"
                        >
                          <Button size="sm" variant="secondary" className="bg-white/90 backdrop-blur-sm">
                            <Bookmark className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="absolute bottom-3 left-3">
                          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
                            {CATEGORIES.find((cat) => cat.id === article.category)?.label}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-semibold mb-2 line-clamp-2">{article.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                          {article.description}
                        </p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {article.readTime} min read
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {article.popularity} readers
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {article.tags.map((tag, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button className="w-full bg-[var(--color-ink)] text-[var(--color-paper)] rounded-lg py-2 hover:from-[var(--color-clay)] hover:to-[var(--color-clay-soft)]">
                          Read Article
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Video cards would go here */}
                <p className="text-muted text-center py-8">Video content coming soon</p>
              </div>
            </TabsContent>

            <TabsContent value="audio" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Audio guides would go here */}
                <p className="text-muted text-center py-8">Audio guides coming soon</p>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}

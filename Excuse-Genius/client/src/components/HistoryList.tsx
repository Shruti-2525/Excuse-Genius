import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HistoryCard } from "./HistoryCard";
import { Search, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Excuse } from "@shared/schema";

const categories = ["all", "work", "school", "social", "family", "emergency"] as const;

interface HistoryListProps {
  excuses: Excuse[];
  onView?: (id: string) => void;
  onRegenerate?: (id: string) => void;
  onDelete?: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
  onGenerateFirst?: () => void;
}

export function HistoryList({
  excuses,
  onView,
  onRegenerate,
  onDelete,
  onToggleFavorite,
  onGenerateFirst,
}: HistoryListProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredExcuses = excuses.filter((excuse) => {
    const matchesSearch = excuse.excuse.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "all" || excuse.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (excuses.length === 0) {
    return (
      <motion.div 
        className="flex flex-col items-center justify-center py-16 space-y-4 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div 
          className="p-4 rounded-full gradient-ai border border-primary/20"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles className="h-8 w-8 text-primary" />
        </motion.div>
        <div className="space-y-2">
          <h3 className="font-heading font-semibold text-lg">No excuses yet</h3>
          <p className="text-muted-foreground max-w-sm">
            Start generating excuses to build your history. Your past excuses will appear here.
          </p>
        </div>
        {onGenerateFirst && (
          <Button 
            onClick={onGenerateFirst} 
            className="gradient-primary border-0"
            data-testid="button-generate-first"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Generate Your First Excuse
          </Button>
        )}
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div 
        className="flex flex-col sm:flex-row gap-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search excuses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 border-border/50 focus:border-primary/50"
            data-testid="input-search-history"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat, index) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.03 }}
            >
              <Badge
                variant={selectedCategory === cat ? "default" : "outline"}
                className={`cursor-pointer capitalize transition-all ${
                  selectedCategory === cat ? "gradient-primary border-0" : ""
                }`}
                onClick={() => setSelectedCategory(cat)}
                data-testid={`filter-${cat}`}
              >
                {cat}
              </Badge>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {filteredExcuses.length === 0 ? (
        <motion.div 
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-muted-foreground">No excuses match your filters</p>
        </motion.div>
      ) : (
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <AnimatePresence>
            {filteredExcuses.map((excuse, index) => (
              <motion.div
                key={excuse.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
              >
                <HistoryCard
                  {...excuse}
                  onView={onView ? () => onView(excuse.id) : undefined}
                  onRegenerate={onRegenerate ? () => onRegenerate(excuse.id) : undefined}
                  onDelete={onDelete ? () => onDelete(excuse.id) : undefined}
                  onToggleFavorite={onToggleFavorite ? () => onToggleFavorite(excuse.id) : undefined}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

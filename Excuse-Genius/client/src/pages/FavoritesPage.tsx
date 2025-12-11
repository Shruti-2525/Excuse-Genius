import { useState } from "react";
import { HistoryList } from "@/components/HistoryList";
import { ExcuseDetailModal } from "@/components/ExcuseDetailModal";
import { useLocation } from "wouter";
import { Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import type { Excuse } from "@shared/schema";

interface FavoritesPageProps {
  excuses: Excuse[];
  isLoading?: boolean;
  onDelete?: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
}

export default function FavoritesPage({ excuses, isLoading, onDelete, onToggleFavorite }: FavoritesPageProps) {
  const [, setLocation] = useLocation();
  const [selectedExcuse, setSelectedExcuse] = useState<Excuse | null>(null);

  const favoriteExcuses = excuses.filter((e) => e.isFavorite);

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <motion.div 
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-muted-foreground">Loading favorites...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      className="p-6 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        <motion.div 
          className="p-2 rounded-lg gradient-primary"
          animate={{ 
            boxShadow: [
              "0 0 10px rgba(139, 92, 246, 0.2)",
              "0 0 20px rgba(139, 92, 246, 0.4)",
              "0 0 10px rgba(139, 92, 246, 0.2)",
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Star className="h-5 w-5 text-white" />
        </motion.div>
        <div>
          <h1 className="font-heading text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Favorites
          </h1>
          <p className="text-muted-foreground mt-1">
            Quick access to your saved excuses
          </p>
        </div>
      </div>

      {favoriteExcuses.length === 0 ? (
        <motion.div 
          className="flex flex-col items-center justify-center py-16 space-y-4 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <motion.div 
            className="p-4 rounded-full gradient-ai border border-primary/20"
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Star className="h-8 w-8 text-primary" />
          </motion.div>
          <div className="space-y-2">
            <h3 className="font-heading font-semibold text-lg">No favorites yet</h3>
            <p className="text-muted-foreground max-w-sm">
              Save excuses you want to reuse quickly. Click the star icon on any excuse to add it here.
            </p>
          </div>
          <Button 
            onClick={() => setLocation("/history")} 
            variant="outline" 
            className="border-primary/30"
            data-testid="button-browse-history"
          >
            Browse History
          </Button>
        </motion.div>
      ) : (
        <HistoryList
          excuses={favoriteExcuses}
          onView={(id) => {
            const excuse = favoriteExcuses.find((e) => e.id === id);
            if (excuse) setSelectedExcuse(excuse);
          }}
          onRegenerate={(id) => {
            console.log("Regenerating excuse:", id);
            setLocation("/");
          }}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
          onGenerateFirst={() => setLocation("/")}
        />
      )}

      <ExcuseDetailModal
        open={!!selectedExcuse}
        onClose={() => setSelectedExcuse(null)}
        excuse={selectedExcuse}
        onRegenerate={() => {
          setSelectedExcuse(null);
          setLocation("/");
        }}
        onToggleFavorite={() => {
          if (selectedExcuse && onToggleFavorite) {
            onToggleFavorite(selectedExcuse.id);
            setSelectedExcuse(null);
          }
        }}
        onGenerateProof={() => {
          setSelectedExcuse(null);
          setLocation("/proofs");
        }}
      />
    </motion.div>
  );
}

import { useState } from "react";
import { HistoryList } from "@/components/HistoryList";
import { ExcuseDetailModal } from "@/components/ExcuseDetailModal";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Clock, Loader2 } from "lucide-react";
import type { Excuse } from "@shared/schema";

interface HistoryPageProps {
  excuses: Excuse[];
  isLoading?: boolean;
  onDelete?: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
}

export default function HistoryPage({ excuses, isLoading, onDelete, onToggleFavorite }: HistoryPageProps) {
  const [, setLocation] = useLocation();
  const [selectedExcuse, setSelectedExcuse] = useState<Excuse | null>(null);

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <motion.div 
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-muted-foreground">Loading history...</p>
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
          <Clock className="h-5 w-5 text-white" />
        </motion.div>
        <div>
          <h1 className="font-heading text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Excuse History
          </h1>
          <p className="text-muted-foreground mt-1">
            View and manage your previously generated excuses
          </p>
        </div>
      </div>

      <HistoryList
        excuses={excuses}
        onView={(id) => {
          const excuse = excuses.find((e) => e.id === id);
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
            setSelectedExcuse({
              ...selectedExcuse,
              isFavorite: !selectedExcuse.isFavorite,
            });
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

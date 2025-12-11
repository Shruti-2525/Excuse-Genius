import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, RefreshCw, Star, FileText, Check, Clock, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Excuse } from "@shared/schema";

interface ExcuseDetailModalProps {
  open: boolean;
  onClose: () => void;
  excuse: Excuse | null;
  onRegenerate?: () => void;
  onToggleFavorite?: () => void;
  onGenerateProof?: () => void;
}

export function ExcuseDetailModal({
  open,
  onClose,
  excuse,
  onRegenerate,
  onToggleFavorite,
  onGenerateProof,
}: ExcuseDetailModalProps) {
  const [copied, setCopied] = useState(false);

  if (!excuse) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(excuse.excuse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (date: Date | string | null) => {
    if (!date) return "Unknown date";
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return dateObj.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg border-border/50">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Excuse Details
          </DialogTitle>
          <DialogDescription className="flex items-center gap-2 flex-wrap">
            <Clock className="h-3 w-3" />
            {formatDate(excuse.createdAt)}
          </DialogDescription>
        </DialogHeader>

        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className="capitalize">
              {excuse.category}
            </Badge>
            <Badge variant="outline" className="capitalize">
              {excuse.tone}
            </Badge>
            {excuse.isFavorite && (
              <Badge className="gap-1 gradient-primary border-0">
                <Star className="h-3 w-3 fill-current" />
                Favorite
              </Badge>
            )}
          </div>

          <div className="p-4 bg-gradient-to-br from-muted to-muted/50 rounded-lg border border-border/50">
            <p className="text-base leading-relaxed" data-testid="text-modal-excuse">
              {excuse.excuse}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Button variant="outline" onClick={handleCopy} data-testid="button-modal-copy">
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-2 text-green-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </>
              )}
            </Button>
            {onRegenerate && (
              <Button variant="outline" onClick={onRegenerate} data-testid="button-modal-regenerate">
                <RefreshCw className="h-4 w-4 mr-2" />
                Regenerate
              </Button>
            )}
            {onToggleFavorite && (
              <Button
                variant={excuse.isFavorite ? "default" : "outline"}
                className={excuse.isFavorite ? "gradient-primary border-0" : ""}
                onClick={onToggleFavorite}
                data-testid="button-modal-favorite"
              >
                <Star className={`h-4 w-4 mr-2 ${excuse.isFavorite ? "fill-current" : ""}`} />
                {excuse.isFavorite ? "Saved" : "Save"}
              </Button>
            )}
            {onGenerateProof && (
              <Button 
                variant="secondary" 
                className="gradient-primary border-0 text-white"
                onClick={onGenerateProof} 
                data-testid="button-modal-proof"
              >
                <FileText className="h-4 w-4 mr-2" />
                Generate Proof
              </Button>
            )}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  GraduationCap,
  Users,
  Home,
  AlertTriangle,
  Clock,
  RefreshCw,
  Trash2,
  Star,
  Eye,
} from "lucide-react";
import { motion } from "framer-motion";

const categoryIcons: Record<string, typeof Briefcase> = {
  work: Briefcase,
  school: GraduationCap,
  social: Users,
  family: Home,
  emergency: AlertTriangle,
};

interface HistoryCardProps {
  id: string;
  excuse: string;
  category: string;
  tone: string;
  createdAt: Date | string | null;
  isFavorite?: boolean | null;
  onView?: () => void;
  onRegenerate?: () => void;
  onDelete?: () => void;
  onToggleFavorite?: () => void;
}

export function HistoryCard({
  id,
  excuse,
  category,
  tone,
  createdAt,
  isFavorite = false,
  onView,
  onRegenerate,
  onDelete,
  onToggleFavorite,
}: HistoryCardProps) {
  const CategoryIcon = categoryIcons[category] || Briefcase;
  
  const formatDate = (date: Date | string | null) => {
    if (!date) return "Unknown";
    const dateObj = typeof date === "string" ? new Date(date) : date;
    const now = new Date();
    const diff = now.getTime() - dateObj.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return dateObj.toLocaleDateString();
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="group border-border/50 hover:border-primary/30 transition-colors" data-testid={`history-card-${id}`}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary" className="gap-1 capitalize">
                <CategoryIcon className="h-3 w-3" />
                {category}
              </Badge>
              <Badge variant="outline" className="capitalize">{tone}</Badge>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {formatDate(createdAt)}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm line-clamp-3" data-testid={`text-excuse-preview-${id}`}>
            {excuse}
          </p>
          
          <div className="flex items-center gap-2 flex-wrap">
            {onView && (
              <Button size="sm" variant="outline" onClick={onView} data-testid={`button-view-${id}`}>
                <Eye className="h-3 w-3 mr-1" />
                View
              </Button>
            )}
            {onRegenerate && (
              <Button size="sm" variant="outline" onClick={onRegenerate} data-testid={`button-regenerate-${id}`}>
                <RefreshCw className="h-3 w-3 mr-1" />
                Regenerate
              </Button>
            )}
            {onToggleFavorite && (
              <Button
                size="sm"
                variant={isFavorite ? "default" : "outline"}
                className={isFavorite ? "gradient-primary border-0" : ""}
                onClick={onToggleFavorite}
                data-testid={`button-favorite-${id}`}
              >
                <Star className={`h-3 w-3 mr-1 ${isFavorite ? "fill-current" : ""}`} />
                {isFavorite ? "Saved" : "Save"}
              </Button>
            )}
            {onDelete && (
              <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={onDelete} data-testid={`button-delete-${id}`}>
                <Trash2 className="h-3 w-3" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

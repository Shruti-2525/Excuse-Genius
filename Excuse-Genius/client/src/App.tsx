import { Switch, Route, useLocation } from "wouter";
import { queryClient, apiRequest } from "./lib/queryClient";
import { QueryClientProvider, useQuery, useMutation } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LoginPage } from "@/components/LoginPage";
import GeneratePage from "@/pages/GeneratePage";
import HistoryPage from "@/pages/HistoryPage";
import FavoritesPage from "@/pages/FavoritesPage";
import ProofsPage from "@/pages/ProofsPage";
import NotFound from "@/pages/not-found";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import type { Excuse } from "@shared/schema";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function AuthenticatedApp() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const { data: excuses = [], isLoading: excusesLoading } = useQuery<Excuse[]>({
    queryKey: ["/api/excuses"],
  });

  const generateMutation = useMutation({
    mutationFn: async (params: {
      category: string;
      context: string;
      tone: string;
      believability: number;
    }) => {
      const res = await apiRequest("POST", "/api/excuses/generate", params);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/excuses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate excuse",
        variant: "destructive",
      });
    },
  });

  const favoriteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await apiRequest("PATCH", `/api/excuses/${id}/favorite`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/excuses"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/excuses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/excuses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Deleted",
        description: "Excuse has been deleted",
      });
    },
  });

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleGenerate = async (params: {
    category: string;
    context: string;
    tone: string;
    believability: number;
  }) => {
    const result = await generateMutation.mutateAsync(params);
    return {
      excuse: result.excuse,
      category: result.category,
      tone: result.tone,
      believability: result.believability,
    };
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleToggleFavorite = (id: string) => {
    favoriteMutation.mutate(id);
  };

  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar user={user} onLogout={handleLogout} />
        <div className="flex flex-col flex-1 overflow-hidden">
          <motion.header 
            className="flex items-center justify-between gap-4 p-3 border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </motion.header>
          <main className="flex-1 overflow-auto bg-gradient-to-b from-background to-muted/20">
            <AnimatePresence mode="wait">
              <Switch>
                <Route path="/">
                  <GeneratePage onGenerate={handleGenerate} />
                </Route>
                <Route path="/history">
                  <HistoryPage
                    excuses={excuses}
                    isLoading={excusesLoading}
                    onDelete={handleDelete}
                    onToggleFavorite={handleToggleFavorite}
                  />
                </Route>
                <Route path="/favorites">
                  <FavoritesPage
                    excuses={excuses}
                    isLoading={excusesLoading}
                    onDelete={handleDelete}
                    onToggleFavorite={handleToggleFavorite}
                  />
                </Route>
                <Route path="/proofs">
                  <ProofsPage />
                </Route>
                <Route component={NotFound} />
              </Switch>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function AppContent() {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-ai">
        <motion.div 
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Loader2 className="h-8 w-8 text-primary" />
          </motion.div>
          <p className="text-muted-foreground">Loading ExcuseAI...</p>
        </motion.div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return <AuthenticatedApp />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

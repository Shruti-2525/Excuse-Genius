import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Clock,
  Star,
  FileText,
  LogOut,
  BrainCircuit,
} from "lucide-react";
import { motion } from "framer-motion";

const mainNavItems = [
  {
    title: "Generate",
    url: "/",
    icon: Sparkles,
  },
  {
    title: "History",
    url: "/history",
    icon: Clock,
  },
  {
    title: "Favorites",
    url: "/favorites",
    icon: Star,
  },
  {
    title: "Proof Docs",
    url: "/proofs",
    icon: FileText,
  },
];

interface AppSidebarProps {
  user?: {
    id?: string;
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
    profileImageUrl?: string | null;
    excuseCount?: number;
  } | null;
  onLogout?: () => void;
}

export function AppSidebar({ user, onLogout }: AppSidebarProps) {
  const [location] = useLocation();

  const displayName = user?.firstName && user?.lastName 
    ? `${user.firstName} ${user.lastName}` 
    : user?.email?.split('@')[0] || 'User';

  const initials = user?.firstName && user?.lastName
    ? `${user.firstName[0]}${user.lastName[0]}`
    : displayName.slice(0, 2).toUpperCase();

  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="p-4">
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div 
            className="p-2 rounded-xl gradient-primary shadow-lg"
            animate={{ 
              boxShadow: [
                "0 0 15px rgba(139, 92, 246, 0.3)",
                "0 0 25px rgba(139, 92, 246, 0.5)",
                "0 0 15px rgba(139, 92, 246, 0.3)",
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="h-5 w-5 text-white" />
          </motion.div>
          <div>
            <h1 className="font-heading font-bold text-lg bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ExcuseAI
            </h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <BrainCircuit className="h-3 w-3" />
              Powered by GPT-5
            </p>
          </div>
        </motion.div>
      </SidebarHeader>

      <SidebarContent>
        {user && (
          <SidebarGroup>
            <SidebarGroupContent>
              <motion.div 
                className="p-4 mx-2 rounded-xl gradient-ai border border-primary/10"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="border-2 border-primary/30">
                    <AvatarImage src={user.profileImageUrl || undefined} />
                    <AvatarFallback className="gradient-primary text-white">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{displayName}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {user.excuseCount || 0} excuses generated
                    </p>
                  </div>
                </div>
              </motion.div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground/70">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={location === item.url}
                      className={location === item.url ? "bg-primary/10 text-primary border-primary/20" : ""}
                    >
                      <Link href={item.url} data-testid={`nav-${item.title.toLowerCase()}`}>
                        <item.icon className={`h-4 w-4 ${location === item.url ? "text-primary" : ""}`} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </motion.div>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        {onLogout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
              onClick={onLogout}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </motion.div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}

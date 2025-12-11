import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "../AppSidebar";

export default function AppSidebarExample() {
  // todo: remove mock functionality
  const mockUser = {
    name: "Alex Johnson",
    email: "alex@example.com",
    excuseCount: 42,
  };

  return (
    <SidebarProvider>
      <AppSidebar
        user={mockUser}
        onLogout={() => console.log("Logout triggered")}
      />
    </SidebarProvider>
  );
}

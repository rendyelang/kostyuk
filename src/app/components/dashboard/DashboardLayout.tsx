import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { Menu } from "lucide-react";
import { SidebarContent } from "./Sidebar";
import { Sheet, SheetContent, SheetTitle } from "../ui/sheet";
import { Logo } from "../common/Logo";
import { useStore } from "../../lib/store";

export function DashboardLayout() {
  const { currentUser, loading } = useStore();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (loading) return null;
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 p-4 lg:block">
        <div className="glass h-full rounded-3xl">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="left" className="w-72 border-none bg-transparent p-3">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <div className="glass-strong h-full rounded-3xl">
            <SidebarContent onNavigate={() => setDrawerOpen(false)} />
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <div className="glass sticky top-0 z-30 flex items-center justify-between px-4 py-3 lg:hidden">
          <Logo />
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex size-10 items-center justify-center rounded-xl text-slate-700"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
        </div>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8" key={location.pathname}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

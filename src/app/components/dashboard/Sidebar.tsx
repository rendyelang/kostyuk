import { NavLink, useNavigate } from "react-router";
import {
  CreditCard,
  LayoutDashboard,
  LogOut,
  BedDouble,
  Receipt,
  Settings,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo } from "../common/Logo";
import { Button } from "../ui/button";
import { useStore } from "../../lib/store";
import { cn } from "../ui/utils";
import { FREE_ROOM_LIMIT } from "../../lib/constants";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

function SubscriptionCard() {
  const { currentUser, myRooms } = useStore();
  const navigate = useNavigate();
  if (!currentUser) return null;

  if (currentUser.plan === "premium") {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-kostyuk-primary to-kostyuk-secondary p-4 text-white shadow-lg shadow-kostyuk-primary/30">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4" />
          <p className="text-sm" style={{ fontWeight: 700 }}>PREMIUM</p>
        </div>
        <p className="mt-1 text-xs text-white/85">Unlimited Rooms</p>
      </div>
    );
  }

  const used = myRooms.length;
  const pct = Math.min(100, (used / FREE_ROOM_LIMIT) * 100);
  return (
    <div className="rounded-2xl border border-white/50 bg-white/50 p-4">
      <p className="text-xs tracking-wide text-slate-500" style={{ fontWeight: 600 }}>
        FREE PLAN
      </p>
      <p className="mt-1.5 text-sm text-slate-800">
        {used} / {FREE_ROOM_LIMIT} Rooms Used
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-kostyuk-primary to-kostyuk-secondary transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <Button
        size="sm"
        className="mt-3 w-full rounded-xl"
        onClick={() => navigate("/dashboard/subscription")}
      >
        Upgrade to Premium
      </Button>
    </div>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();

  const userNav: NavItem[] = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/dashboard/rooms", label: "Room Management", icon: BedDouble },
    { to: "/dashboard/subscription", label: "Subscription", icon: CreditCard },
  ];

  const adminNav: NavItem[] = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
    { to: "/dashboard/rooms", label: "Room Management", icon: BedDouble },
    { to: "/dashboard/billing", label: "Billing", icon: Receipt },
    { to: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  const items = currentUser?.isAdmin ? adminNav : userNav;

  const handleLogout = async () => {
    await logout();
    onNavigate?.();
    navigate("/");
  };

  return (
    <div className="flex h-full flex-col gap-6 p-5">
      <Logo />

      <nav className="flex flex-1 flex-col gap-1.5">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm transition-colors",
                isActive
                  ? "bg-gradient-to-r from-kostyuk-primary to-kostyuk-secondary text-white shadow-md shadow-kostyuk-primary/25"
                  : "text-slate-600 hover:bg-white/60",
              )
            }
          >
            <item.icon className="size-[18px]" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {!currentUser?.isAdmin && <SubscriptionCard />}

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm text-slate-600 transition-colors hover:bg-white/60"
      >
        <LogOut className="size-[18px]" />
        Logout
      </button>
    </div>
  );
}

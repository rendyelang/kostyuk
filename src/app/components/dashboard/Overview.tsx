import { Link } from "react-router";
import {
  BedDouble,
  CheckCircle2,
  CreditCard,
  DoorOpen,
  Home,
  Plus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { GlassCard } from "../common/GlassCard";
import { EmptyState } from "../common/EmptyState";
import { RoomStatusBadge } from "../common/StatusBadge";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import { useStore } from "../../lib/store";
import { formatIDR } from "../../lib/constants";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { getImageUrl } from "@/services/appwrite";

function StatCard({
  icon: Icon,
  label,
  value,
  tint,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  tint: string;
}) {
  return (
    <GlassCard className="flex items-center gap-4 p-6">
      <div className={`flex size-12 items-center justify-center rounded-2xl ${tint}`}>
        <Icon className="size-6" />
      </div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.75rem" }}>
          {value}
        </p>
      </div>
    </GlassCard>
  );
}

export function Overview() {
  const { currentUser, myRooms, loading } = useStore();

  const total = myRooms.length;
  const available = myRooms.filter((r) => r.status === "available").length;
  const occupied = myRooms.filter((r) => r.status === "occupied").length;
  const recent = myRooms.slice(0, 5);

  return (
    <div>
      <PageHeader
        title={`Hi, ${currentUser?.name?.split(" ")[0] ?? "there"} 👋`}
        subtitle="Here's a quick overview of your boarding house."
      />

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-24 rounded-3xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard icon={Home} label="Total Rooms" value={total} tint="bg-kostyuk-accent/40 text-kostyuk-primary" />
          <StatCard icon={DoorOpen} label="Available Rooms" value={available} tint="bg-success/15 text-success" />
          <StatCard icon={BedDouble} label="Occupied Rooms" value={occupied} tint="bg-warning/15 text-warning" />
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Recent Rooms */}
        <GlassCard className="p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.125rem" }}>
              Recent Rooms
            </h2>
            <Button asChild variant="ghost" size="sm" className="rounded-lg text-kostyuk-primary">
              <Link to="/dashboard/rooms">View all</Link>
            </Button>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-16 rounded-2xl" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <EmptyState
              icon={BedDouble}
              title="No Rooms Yet"
              description="Add your first room to start managing your boarding house."
              action={
                <Button asChild className="rounded-xl">
                  <Link to="/dashboard/rooms">
                    <Plus className="size-4" /> Add Room
                  </Link>
                </Button>
              }
            />
          ) : (
            <ul className="space-y-3">
              {recent.map((room) => (
                <li
                  key={room.id}
                  className="flex items-center gap-4 rounded-2xl border border-white/40 bg-white/40 p-3"
                >
                  <ImageWithFallback
                    src={getImageUrl(room.images[0])}
                    alt={room.roomName}
                    className="size-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-slate-800" style={{ fontWeight: 600 }}>
                      {room.roomName}
                    </p>
                    <p className="text-sm text-slate-500">{formatIDR(room.price)} / bulan</p>
                  </div>
                  <RoomStatusBadge status={room.status} />
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard className="p-6">
          <h2 className="mb-4" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.125rem" }}>
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Button asChild className="h-12 w-full justify-start rounded-2xl">
              <Link to="/dashboard/rooms">
                <Plus className="size-4" /> Add a New Room
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 w-full justify-start rounded-2xl bg-white/50">
              <Link to="/dashboard/rooms">
                <BedDouble className="size-4" /> Manage Rooms
              </Link>
            </Button>
            {!currentUser?.isAdmin && currentUser?.plan === "free" && (
              <Button asChild variant="outline" className="h-12 w-full justify-start rounded-2xl bg-white/50">
                <Link to="/dashboard/subscription">
                  <CreditCard className="size-4" /> Upgrade to Premium
                </Link>
              </Button>
            )}
          </div>

          {currentUser?.plan === "premium" && (
            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-success/10 p-3 text-sm text-success">
              <CheckCircle2 className="size-4" /> Premium active — unlimited rooms.
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

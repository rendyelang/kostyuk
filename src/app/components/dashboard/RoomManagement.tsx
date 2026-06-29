import { useMemo, useState } from "react";
import { BedDouble, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "./PageHeader";
import { GlassCard } from "../common/GlassCard";
import { EmptyState } from "../common/EmptyState";
import { RoomStatusBadge } from "../common/StatusBadge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { RoomFormModal, type RoomFormValues } from "./RoomFormModal";
import { UpgradeModal } from "./UpgradeModal";
import { useStore } from "../../lib/store";
import { formatIDR } from "../../lib/constants";
import type { Room } from "../../lib/types";
import { getImageUrl } from "@/services/appwrite";

function RoomCard({
  room,
  onEdit,
  onDelete,
}: {
  room: Room;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <GlassCard hover className="flex flex-col overflow-hidden">
      <div className="relative">
        <ImageWithFallback
          src={getImageUrl(room.images[0])}
          alt={room.roomName}
          className="h-44 w-full object-cover"
        />
        <div className="absolute left-3 top-3">
          <RoomStatusBadge status={room.status} />
        </div>
        {room.images.length > 1 && (
          <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs text-white">
            +{room.images.length - 1} photos
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 600 }}>
          {room.roomName}
        </h3>
        <p className="mt-0.5 text-kostyuk-primary" style={{ fontWeight: 600 }}>
          {formatIDR(room.price)} <span className="text-sm text-slate-400">/ bulan</span>
        </p>
        {room.description && (
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-500">{room.description}</p>
        )}
        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" className="flex-1 rounded-xl bg-white/50" onClick={onEdit}>
            <Pencil className="size-3.5" /> Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-xl bg-white/50 text-danger hover:text-danger"
            onClick={onDelete}
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}

export function RoomManagement() {
  const { myRooms, canAddRoom, addRoom, updateRoom, deleteRoom } = useStore();
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Room | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return myRooms;
    return myRooms.filter(
      (r) =>
        r.roomName.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q),
    );
  }, [myRooms, query]);

  const handleAddClick = () => {
    if (!canAddRoom) {
      setUpgradeOpen(true);
      return;
    }
    setEditing(null);
    setFormOpen(true);
  };

  const handleSubmit = async (values: RoomFormValues) => {
    if (editing) {
      await updateRoom(editing.id, {
        roomName: values.roomName,
        price: values.price,
        status: values.status,
        description: values.description,
        existingImageIds: values.existingImageIds,
        newImageFiles: values.newImageFiles,
      });
    } else {
      const res = await addRoom({
        roomName: values.roomName,
        price: values.price,
        status: values.status,
        description: values.description,
        imageFiles: values.newImageFiles,
      });
      if (!res.ok) {
        if (res.error === "limit") {
          setUpgradeOpen(true);
          throw new Error("Free plan room limit reached (maximum 3 rooms).");
        }
        throw new Error(res.error || "Failed to create room.");
      }
    }
  };

  const confirmDelete = async () => {
    if (deleteTarget) {
      try {
        await deleteRoom(deleteTarget.id);
        toast.success("Room deleted.");
        setDeleteTarget(null);
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Failed to delete room.";
        toast.error(msg);
      }
    }
  };

  return (
    <div>
      <PageHeader
        title="Room Management"
        subtitle="Create, edit and track every room in your boarding house."
        action={
          <Button className="rounded-xl" onClick={handleAddClick}>
            <Plus className="size-4" /> Add Room
          </Button>
        }
      />

      <div className="mb-6 max-w-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rooms..."
            className="h-11 rounded-xl bg-white/70 pl-9"
          />
        </div>
      </div>

      {myRooms.length === 0 ? (
        <GlassCard>
          <EmptyState
            icon={BedDouble}
            title="No Rooms Yet"
            description="Add your first room to start managing your boarding house."
            action={
              <Button className="rounded-xl" onClick={handleAddClick}>
                <Plus className="size-4" /> Add Room
              </Button>
            }
          />
        </GlassCard>
      ) : filtered.length === 0 ? (
        <GlassCard>
          <EmptyState
            icon={Search}
            title="No rooms found"
            description={`No rooms match "${query}". Try a different search.`}
          />
        </GlassCard>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onEdit={() => {
                setEditing(room);
                setFormOpen(true);
              }}
              onDelete={() => setDeleteTarget(room)}
            />
          ))}
        </div>
      )}

      <RoomFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        initial={editing}
        onSubmit={handleSubmit}
      />

      <UpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} />

      <AlertDialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <AlertDialogContent className="glass-strong rounded-3xl border-none">
          <AlertDialogHeader>
            <AlertDialogTitle style={{ fontFamily: "var(--font-heading)" }}>
              Delete this room?
            </AlertDialogTitle>
            <AlertDialogDescription>
              &quot;{deleteTarget?.roomName}&quot; will be permanently removed. This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-xl bg-danger text-white hover:bg-danger/90"
              onClick={confirmDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { ImageUploader, type NewImageItem } from "./ImageUploader";
import type { Room, RoomStatus } from "../../lib/types";

export interface RoomFormValues {
  roomName: string;
  price: number;
  status: RoomStatus;
  description: string;
  existingImageIds: string[];
  newImageFiles: File[];
}

export function RoomFormModal({
  open,
  onOpenChange,
  initial,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial?: Room | null;
  onSubmit: (values: RoomFormValues) => Promise<void>;
}) {
  const [roomName, setRoomName] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState<RoomStatus>("available");
  const [description, setDescription] = useState("");
  const [existingIds, setExistingIds] = useState<string[]>([]);
  const [newItems, setNewItems] = useState<NewImageItem[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setRoomName(initial?.roomName ?? "");
      setPrice(initial ? String(initial.price) : "");
      setStatus(initial?.status ?? "available");
      setDescription(initial?.description ?? "");
      setExistingIds(initial?.images ?? []);
      setNewItems([]);
      setError("");
      setBusy(false);
    }
  }, [open, initial]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!roomName.trim()) return setError("Room name is required.");
    const priceNum = Number(price);
    if (!price || Number.isNaN(priceNum) || priceNum <= 0)
      return setError("A valid monthly price is required.");
    if (existingIds.length + newItems.length === 0)
      return setError("Please add at least one image.");

    setBusy(true);
    try {
      await onSubmit({
        roomName: roomName.trim(),
        price: priceNum,
        status,
        description: description.trim(),
        existingImageIds: existingIds,
        newImageFiles: newItems.map((i) => i.file),
      });
      toast.success(initial ? "Room updated." : "Room created.");
      onOpenChange(false);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong max-h-[90vh] overflow-y-auto rounded-3xl border-none sm:max-w-lg">
        <DialogHeader>
          <DialogTitle style={{ fontFamily: "var(--font-heading)" }}>
            {initial ? "Edit Room" : "Create Room"}
          </DialogTitle>
          <DialogDescription>
            Fill in the room details. Fields marked are required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="roomName">Room Name</Label>
            <Input
              id="roomName"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="e.g. Kamar A1 - Lantai 1"
              className="h-11 rounded-xl bg-white/70"
              disabled={busy}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Monthly Price (IDR)</Label>
              <Input
                id="price"
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="850000"
                className="h-11 rounded-xl bg-white/70"
                disabled={busy}
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as RoomStatus)} disabled={busy}>
                <SelectTrigger className="!h-11 rounded-xl bg-white/70">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="occupied">Occupied</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the room facilities..."
              className="min-h-20 rounded-xl bg-white/70"
              disabled={busy}
            />
          </div>

          <div className="space-y-2">
            <Label>Room Images</Label>
            <ImageUploader
              existingIds={existingIds}
              newItems={newItems}
              onRemoveExisting={(id) =>
                setExistingIds((prev) => prev.filter((x) => x !== id))
              }
              onRemoveNew={(i) =>
                setNewItems((prev) => prev.filter((_, idx) => idx !== i))
              }
              onAddFiles={(items) =>
                setNewItems((prev) => [...prev, ...items])
              }
            />
          </div>

          {error && <p className="text-sm text-danger">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              className="rounded-xl"
              onClick={() => onOpenChange(false)}
              disabled={busy}
            >
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl" disabled={busy}>
              {busy ? "Saving…" : initial ? "Save Changes" : "Create Room"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

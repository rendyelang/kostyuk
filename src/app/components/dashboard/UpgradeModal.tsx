import { useNavigate } from "react-router";
import { Sparkles, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { FREE_ROOM_LIMIT } from "../../lib/constants";

export function UpgradeModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();
  const perks = ["Unlimited rooms", "Upload multiple photos", "Priority support"];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong rounded-3xl border-none sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-kostyuk-primary to-kostyuk-secondary text-white shadow-lg shadow-kostyuk-primary/30">
            <Sparkles className="size-7" />
          </div>
          <DialogTitle className="text-center" style={{ fontFamily: "var(--font-heading)" }}>
            Room limit reached
          </DialogTitle>
          <DialogDescription className="text-center">
            The free plan allows up to {FREE_ROOM_LIMIT} rooms. Upgrade to Premium
            for unlimited rooms.
          </DialogDescription>
        </DialogHeader>
        <ul className="my-2 space-y-2.5">
          {perks.map((p) => (
            <li key={p} className="flex items-center gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="size-4 text-success" /> {p}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2">
          <Button
            className="h-11 w-full rounded-xl"
            onClick={() => {
              onOpenChange(false);
              navigate("/dashboard/subscription");
            }}
          >
            Upgrade to Premium
          </Button>
          <Button variant="ghost" className="rounded-xl" onClick={() => onOpenChange(false)}>
            Maybe later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

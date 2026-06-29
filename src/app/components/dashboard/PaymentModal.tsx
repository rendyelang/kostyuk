import { useEffect, useState } from "react";
import { Copy, QrCode, Smartphone, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useStore } from "../../lib/store";
import { PAYMENT_INFO, PREMIUM_PRICE, formatIDR } from "../../lib/constants";
import { fileToDataUrl } from "../../lib/files";
import type { PaymentMethod } from "../../lib/types";
import * as storageService from "../../../services/appwrite/storage";

function CopyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/50 bg-white/50 px-4 py-3">
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-slate-800" style={{ fontWeight: 600 }}>
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(value);
          toast.success(`${label} copied`);
        }}
        className="flex size-9 items-center justify-center rounded-lg text-kostyuk-primary hover:bg-kostyuk-accent/30"
        aria-label={`Copy ${label}`}
      >
        <Copy className="size-4" />
      </button>
    </div>
  );
}

export function PaymentModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { submitPayment } = useStore();
  const [method, setMethod] = useState<PaymentMethod>("dana");
  const [proof, setProof] = useState<string>("");
  const [fileObj, setFileObj] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setMethod("dana");
      setProof("");
      setFileObj(null);
      setLoading(false);
    }
  }, [open]);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file.");
      return;
    }
    setFileObj(file);
    setProof(await fileToDataUrl(file));
  };

  const handleSubmit = async () => {
    if (!fileObj || !proof) {
      toast.error("Please upload your payment proof first.");
      return;
    }
    setLoading(true);
    try {
      const fileId = await storageService.uploadPaymentProof(fileObj);
      await submitPayment(fileId, method);
      toast.success("Payment proof submitted. Awaiting verification.");
      onOpenChange(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to submit payment proof.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong max-h-[90vh] overflow-y-auto rounded-3xl border-none sm:max-w-md">
        <DialogHeader>
          <DialogTitle style={{ fontFamily: "var(--font-heading)" }}>Upgrade to Premium</DialogTitle>
          <DialogDescription>Transfer {formatIDR(PREMIUM_PRICE)} and upload your payment proof for verification.</DialogDescription>
        </DialogHeader>

        <Tabs value={method} onValueChange={(v) => setMethod(v as PaymentMethod)}>
          <TabsList className="grid w-full grid-cols-2 rounded-xl bg-white/50">
            <TabsTrigger value="dana" className="rounded-lg">
              <Smartphone className="size-4" /> DANA
            </TabsTrigger>
            <TabsTrigger value="qris" className="rounded-lg">
              <QrCode className="size-4" /> QRIS
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dana" className="mt-4 space-y-3">
            <CopyRow label="DANA Number" value={PAYMENT_INFO.danaNumber} />
            <CopyRow label="Recipient Name" value={PAYMENT_INFO.recipientName} />
            <CopyRow label="Amount" value={formatIDR(PREMIUM_PRICE)} />
          </TabsContent>

          <TabsContent value="qris" className="mt-4">
            <div className="flex flex-col items-center rounded-2xl border border-white/50 bg-white/50 p-5">
              <div className="flex size-44 items-center justify-center rounded-xl bg-white">
                <img src="/qris.png" alt="QRIS Barcode" className="h-full w-full object-contain" />
              </div>
              <p className="mt-3 text-sm text-slate-600">{PAYMENT_INFO.qrisLabel}</p>
              <p className="mt-1 text-slate-800" style={{ fontWeight: 600 }}>
                {formatIDR(PREMIUM_PRICE)}
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Upload proof */}
        <div className="mt-4">
          <p className="mb-2 text-sm text-slate-700" style={{ fontWeight: 600 }}>
            Upload Payment Proof
          </p>
          {proof ? (
            <div className="relative">
              <ImageWithFallback src={proof} alt="Payment proof" className="max-h-56 w-full rounded-xl object-contain bg-white/60" />
              <button type="button" onClick={() => setProof("")} className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/55 text-white" aria-label="Remove proof">
                <X className="size-4" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-kostyuk-primary/40 bg-white/40 px-4 py-8 text-kostyuk-primary transition-colors hover:bg-kostyuk-accent/30">
              <UploadCloud className="size-6" />
              <span className="text-sm">Click to upload screenshot</span>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
            </label>
          )}
        </div>

        <Button className="mt-4 h-11 w-full rounded-xl" onClick={handleSubmit} disabled={loading}>
          {loading ? "Submitting Proof..." : "Submit for Verification"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

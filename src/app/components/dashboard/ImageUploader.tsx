import { useRef } from "react";
import { ImagePlus, X } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { getImageUrl } from "@/services/appwrite/storage";
import { fileToDataUrl } from "../../lib/files";
import { toast } from "sonner";

export interface NewImageItem {
  file: File;
  preview: string;
}

export function ImageUploader({
  existingIds,
  newItems,
  onRemoveExisting,
  onRemoveNew,
  onAddFiles,
}: {
  existingIds: string[];
  newItems: NewImageItem[];
  onRemoveExisting: (id: string) => void;
  onRemoveNew: (index: number) => void;
  onAddFiles: (items: NewImageItem[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const valid = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (valid.length !== files.length) {
      toast.error("Only image files are allowed.");
    }
    try {
      const previews = await Promise.all(valid.map(fileToDataUrl));
      onAddFiles(valid.map((file, i) => ({ file, preview: previews[i] })));
    } catch {
      toast.error("Failed to read one or more images.");
    }
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {existingIds.map((id) => (
          <div key={id} className="group relative aspect-square">
            <ImageWithFallback
              src={getImageUrl(id)}
              alt="Room image"
              className="h-full w-full rounded-xl object-cover"
            />
            <button
              type="button"
              onClick={() => onRemoveExisting(id)}
              className="absolute right-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100"
              aria-label="Remove image"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}
        {newItems.map((item, i) => (
          <div key={`new-${i}`} className="group relative aspect-square">
            <ImageWithFallback
              src={item.preview}
              alt={`New image ${i + 1}`}
              className="h-full w-full rounded-xl object-cover"
            />
            <button
              type="button"
              onClick={() => onRemoveNew(i)}
              className="absolute right-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100"
              aria-label="Remove image"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-kostyuk-primary/40 bg-white/40 text-kostyuk-primary transition-colors hover:bg-kostyuk-accent/30"
        >
          <ImagePlus className="size-5" />
          <span className="text-xs">Add</span>
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}

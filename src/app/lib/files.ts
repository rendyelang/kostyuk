// Reads a File into a base64 data URL. In the Appwrite-backed version these
// uploads will be replaced by Appwrite Storage file IDs.
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

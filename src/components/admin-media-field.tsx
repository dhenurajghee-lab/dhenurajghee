import { useRef, useState } from "react";
import { Upload, Loader2 } from "lucide-react";

type MediaUploadFieldProps = {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  kind?: "image" | "video";
};

export function MediaUploadField({
  label,
  value,
  onChange,
  accept = "image/*",
  kind = "image",
}: MediaUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Upload failed");
      }
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="admin-field">
      <label className="admin-label">{label}</label>
      <div className="admin-media-row">
        {kind === "image" ? (
          <div className="admin-media-preview">
            {value ? <img src={value} alt={label} /> : <span>No image</span>}
          </div>
        ) : (
          <div className="admin-media-preview admin-media-preview--video">
            {value ? <video src={value} muted playsInline /> : <span>No video</span>}
          </div>
        )}
        <div className="admin-media-controls">
          <input
            type="text"
            className="admin-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={kind === "image" ? "Image URL or upload..." : "Video URL or upload..."}
          />
          <div className="admin-media-actions">
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <button
              type="button"
              className="admin-btn admin-btn--secondary"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              {uploading ? (
                <>
                  <Loader2 size={15} className="admin-spin" /> Uploading...
                </>
              ) : (
                <>
                  <Upload size={15} /> Upload {kind === "image" ? "Photo" : "Video"}
                </>
              )}
            </button>
          </div>
          {error && <p className="admin-error-text">{error}</p>}
        </div>
      </div>
    </div>
  );
}

import { Film, Plus, Upload, X } from "lucide-react";
import { useId, useState, type ChangeEvent } from "react";
import { isValidHttpUrl } from "@/lib/validation";

interface AdminImageFieldProps {
  label?: string;
  value: string;
  onChange: (nextDataUrl: string) => void;
}

function compressImageFile(file: File, maxWidth = 1200, quality = 0.84): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file"));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function AdminImageField({
  label = "Representative Image",
  value,
  onChange,
}: AdminImageFieldProps) {
  const inputId = useId();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setProcessing(true);
    try {
      const dataUrl = await compressImageFile(file);
      onChange(dataUrl);
    } catch {
      setError("Could not process this image. Try a JPG, PNG, or WebP file.");
    } finally {
      setProcessing(false);
      event.target.value = "";
    }
  };

  return (
    <div className="admin-image-field">
      <span className="admin-field-title">{label}</span>
      <div className="admin-image-picker-row">
        <div className="admin-image-thumb">
          {value ? <img src={value} alt={label} /> : <span>No image</span>}
        </div>
        <div className="admin-image-controls">
          <label htmlFor={inputId} className="admin-upload-btn">
            <Upload size={14} />
            {processing ? "Optimizing image..." : "Upload image from computer"}
          </label>
          <input
            id={inputId}
            type="file"
            accept="image/*"
            className="admin-file-hidden"
            onChange={handleFileChange}
          />
          <span className="admin-mono-muted">
            Auto-optimized for fast loading · Updates live on save
          </span>
          {error ? <span className="admin-field-error">{error}</span> : null}
        </div>
      </div>
    </div>
  );
}

interface AdminMultiImageFieldProps {
  label?: string;
  values: string[];
  onChange: (nextValues: string[]) => void;
}

export function AdminMultiImageField({
  label = "Additional Gallery Photos",
  values,
  onChange,
}: AdminMultiImageFieldProps) {
  const inputId = useId();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const handleFilesChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;
    setError("");
    setProcessing(true);
    try {
      const compressed = await Promise.all(files.map((file) => compressImageFile(file)));
      onChange([...values, ...compressed]);
    } catch {
      setError("Some images could not be processed. Use JPG, PNG, or WebP.");
    } finally {
      setProcessing(false);
      event.target.value = "";
    }
  };

  return (
    <div className="admin-image-field">
      <div className="admin-media-head">
        <span className="admin-field-title">{label}</span>
        <label htmlFor={inputId} className="admin-upload-btn">
          <Upload size={14} />
          {processing ? "Optimizing photos..." : "Add gallery photos"}
        </label>
        <input
          id={inputId}
          type="file"
          accept="image/*"
          multiple
          className="admin-file-hidden"
          onChange={handleFilesChange}
        />
      </div>

      {values.length > 0 ? (
        <div className="admin-media-grid">
          {values.map((src, idx) => (
            <div className="admin-media-tile" key={`${idx}-${src.slice(0, 24)}`}>
              <img src={src} alt={`Gallery ${idx + 1}`} />
              <button
                type="button"
                className="admin-media-remove"
                aria-label="Remove gallery photo"
                onClick={() => onChange(values.filter((_, i) => i !== idx))}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <span className="admin-mono-muted">
          Upload multiple photos so visitors can swipe and zoom in on project details.
        </span>
      )}
      {error ? <span className="admin-field-error">{error}</span> : null}
    </div>
  );
}

interface AdminVideoListFieldProps {
  label?: string;
  values: string[];
  onChange: (nextValues: string[]) => void;
}

const MAX_INLINE_VIDEO_BYTES = 3.5 * 1024 * 1024;

export function AdminVideoListField({
  label = "Project Videos",
  values,
  onChange,
}: AdminVideoListFieldProps) {
  const inputId = useId();
  const [videoUrlInput, setVideoUrlInput] = useState("");
  const [error, setError] = useState("");

  const handleVideoFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    if (file.size > MAX_INLINE_VIDEO_BYTES) {
      setError("Direct video upload max is 3.5 MB. For larger videos, paste a video/YouTube link.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setError("Could not read this video file.");
    reader.onload = () => {
      onChange([...values, String(reader.result)]);
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const addVideoUrl = () => {
    const trimmed = videoUrlInput.trim();
    if (!trimmed) return;
    if (!isValidHttpUrl(trimmed)) {
      setError("Please enter a valid http:// or https:// video URL.");
      return;
    }
    setError("");
    onChange([...values, trimmed]);
    setVideoUrlInput("");
  };

  return (
    <div className="admin-image-field">
      <div className="admin-media-head">
        <span className="admin-field-title">{label}</span>
        <label htmlFor={inputId} className="admin-upload-btn">
          <Film size={14} />
          Upload MP4 / WebM clip
        </label>
        <input
          id={inputId}
          type="file"
          accept="video/mp4,video/webm,video/*"
          className="admin-file-hidden"
          onChange={handleVideoFile}
        />
      </div>

      <div className="admin-video-url-row">
        <input
          type="url"
          value={videoUrlInput}
          onChange={(e) => setVideoUrlInput(e.target.value)}
          placeholder="Or paste YouTube / Vimeo / MP4 video URL..."
        />
        <button type="button" className="admin-btn-ghost" onClick={addVideoUrl}>
          <Plus size={13} /> Add link
        </button>
      </div>

      {values.length > 0 ? (
        <div className="admin-media-grid">
          {values.map((src, idx) => (
            <div className="admin-media-tile is-video" key={`${idx}-${src.slice(0, 24)}`}>
              {src.startsWith("data:video") || /\.(mp4|webm|mov)(\?|$)/i.test(src) ? (
                <video src={src} muted playsInline />
              ) : (
                <div className="admin-video-link-badge">
                  <Film size={16} />
                  <span>{src}</span>
                </div>
              )}
              <button
                type="button"
                className="admin-media-remove"
                aria-label="Remove project video"
                onClick={() => onChange(values.filter((_, i) => i !== idx))}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <span className="admin-mono-muted">
          Add local video clips (up to 3.5 MB) or paste YouTube / MP4 links.
        </span>
      )}
      {error ? <span className="admin-field-error">{error}</span> : null}
    </div>
  );
}

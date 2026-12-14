import { Upload } from "lucide-react";
import { useId, useState, type ChangeEvent } from "react";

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

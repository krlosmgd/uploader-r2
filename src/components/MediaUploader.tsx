import React, { useRef, useState } from "react";
import MediaPreview from "./MediaPreview";
import { useSignedUpload } from "../hooks/useSignedUpload";

interface MediaUploaderProps {
  accepted?: string[];
  onUploaded?: (fileUrl: string) => void;
  className?: string;
}

const MediaUploader: React.FC<MediaUploaderProps> = ({
  accepted = ["image/*", "video/*"],
  onUploaded,
  className
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const { generateSignedUpload, uploading } = useSignedUpload();

  const handleSelect = () => inputRef.current?.click();

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];

    if (!f) return;

    setFile(f);

    const uploadedUrl = await generateSignedUpload(f);

    if (uploadedUrl && onUploaded) {
      onUploaded(uploadedUrl);
    }
  };
  

  return (
    <div className={className}>
      <input
        ref={inputRef}
        type="file"
        accept={accepted.join(",")}
        className="hidden"
        onChange={handleChange}
      />

      <button
        type="button"
        onClick={handleSelect}
        className="px-4 py-2 bg-blue-600 text-white rounded"
        disabled={uploading}
      >
        {uploading ? "Subiendo..." : "Seleccionar archivo"}
      </button>

      {file && (
        <div className="mt-3">
          <MediaPreview file={file} />
        </div>
      )}
    </div>
  );
};

export default MediaUploader;
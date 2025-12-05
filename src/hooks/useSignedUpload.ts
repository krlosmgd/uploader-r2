import { useState } from "react";
import { uploadToR2 } from "../utils/uploadToR2";

interface SignedUploadResponse {
  key: string;
  uploadUrl: string;
}

export function useSignedUpload() {
  const [uploading, setUploading] = useState(false);

  const generateSignedUpload = async (file: File): Promise<string | null> => {
    try {
      setUploading(true);

      // 1. Get signed URL from backend
        const res = await fetch("http://127.0.0.1:8000/api/r2/upload-url", {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            filename: file.name
          }),
        });

      if (!res.ok) {
        console.error("Error obteniendo firma de subida", res);
        return null;
      }
     
      const data: SignedUploadResponse = await res.json();
      const uploaded = await uploadToR2(data.uploadUrl, file);
      if (!uploaded) return null;
      return data.key; // Final URL stored in R2
    } catch (err) {
      console.error("Error subiendo archivo:", err);
      return null;
    } finally {
      setUploading(false);
    }
  };

  return { generateSignedUpload, uploading };
}
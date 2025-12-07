import { useState } from "react";
import axios, { type AxiosProgressEvent } from "axios";

type UploadStatus = "idle" | "uploading" | "success" | "error";
interface SignedUploadResponse {
  key: string;
  uploadUrl: string;
}

export function useSignedUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<UploadStatus>("idle");

  const generateSignedUpload = async (file: File): Promise<string | null> => {
    try {
      setUploading(true);
      const request = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/r2/upload-url`,
        {
          filename: file.name,
        },
        {
          headers: {
            "Content-Type": "application/json",
          }
        }
      );

      if (request.status !== 200) {
        console.error("Error obteniendo firma de subida", request);
        return null;
      }

      const data: SignedUploadResponse = await request.data;

      const uploaded = await axios.put(
        data.uploadUrl,
        file,
        {
          headers: {
            "Content-Type": file.type,
          },
          onUploadProgress: (progressEvent: AxiosProgressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / (progressEvent.total || 1)
            );
            setProgress(percentCompleted);
          },
        }
      );
      setStatus("success");
      if (!uploaded) return null;


      return uploaded.config.url || null; // Final URL stored in R2

      
    } catch (err) {
      return null;
    } finally {
      setUploading(false);
    }
  };

  return {
    generateSignedUpload,
    uploading,
    progress,
    status,
    setStatus,
    setProgress,
  };
}

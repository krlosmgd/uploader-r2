import React, { useEffect, useState } from "react";
import { getFileType } from "../utils/getFileType";
import VideoPlayer from "./VideoPlayer";

interface MediaPreviewProps {
  file: File;
}

const MediaPreview: React.FC<MediaPreviewProps> = ({ file }) => {
  const [preview, setPreview] = useState<string>("");

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const type = getFileType(file.name);

  if (type === "image") {
    return <img src={preview} className="w-full rounded" alt="preview" />;
  }

  if (type === "video") {
    return (
      <div className="w-full">
        <VideoPlayer src={preview} />
      </div>
    );
  }

  return <p>Formato no soportado</p>;
};

export default MediaPreview;
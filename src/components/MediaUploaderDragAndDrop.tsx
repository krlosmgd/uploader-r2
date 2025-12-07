import {
  useState,
  useRef,
  type ChangeEvent,
  type DragEvent,
  type MouseEvent,
} from "react";
import { useSignedUpload } from "../hooks/useSignedUpload";

interface FileWithName extends File {
  name: string;
}

const MediaUploaderDragAndDrop = ({ onUploaded }: any) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<FileWithName | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { generateSignedUpload, status, progress, setStatus, setProgress } =
    useSignedUpload();

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (selectedFile: File) => {
    setFile(selectedFile as FileWithName);
    setStatus("uploading");
    setProgress(0);

    if (!selectedFile) return;

    setFile(selectedFile);

    const uploadedUrl = await generateSignedUpload(selectedFile);

    console.log('Uploaded URL:', uploadedUrl);
    if (uploadedUrl && onUploaded) {
      onUploaded(uploadedUrl);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.dropZone,
          ...(dragActive ? styles.dragActive : {}),
          ...(status === "success" ? styles.successBorder : {}),
        }}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
      >
        <input
          ref={inputRef}
          type="file"
          style={styles.input as React.CSSProperties}
          onChange={handleChange}
        />

        {/* Contenido Visual */}
        <div style={styles.content as React.CSSProperties}>
          {status === "idle" && (
            <>
              <p style={styles.text as React.CSSProperties}>
                Arrastra y suelta tu archivo aquí
              </p>
              <span style={styles.subText as React.CSSProperties}>
                o haz click para seleccionar
              </span>
            </>
          )}

          {status === "uploading" && (
            <div style={styles.progressContainer as React.CSSProperties}>
              <p style={styles.text as React.CSSProperties}>
                Subiendo: {file?.name}
              </p>
              <div style={styles.progressBarBg as React.CSSProperties}>
                <div
                  style={
                    {
                      ...styles.progressBarFill,
                      width: `${progress}%`,
                    } as React.CSSProperties
                  }
                ></div>
              </div>
              <p style={styles.percentage as React.CSSProperties}>
                {progress}%
              </p>
            </div>
          )}

          {status === "success" && (
            <div style={styles.result as React.CSSProperties}>
              <p
                style={
                  { ...styles.text, color: "green" } as React.CSSProperties
                }
              >
                ¡Carga Completada!
              </p>
              <p style={styles.subText as React.CSSProperties}>{file?.name}</p>
              <button
                onClick={(e: MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation();
                  setStatus("idle");
                  setFile(null);
                }}
                style={styles.resetButton as React.CSSProperties}
              >
                Subir otro
              </button>
            </div>
          )}

          {status === "error" && (
            <div style={styles.result as React.CSSProperties}>
              <p
                style={{ ...styles.text, color: "red" } as React.CSSProperties}
              >
                Error al subir
              </p>
              <button
                onClick={(e: MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation();
                  setStatus("idle");
                }}
                style={styles.resetButton as React.CSSProperties}
              >
                Intentar de nuevo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: "100%",
    maxWidth: "500px",
    margin: "20px auto",
    fontFamily: "sans-serif",
  },
  dropZone: {
    width: "100%",
    height: "200px",
    border: "2px dashed #cbd5e0",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f7fafc",
    cursor: "pointer",
    transition: "all 0.3s ease",
    position: "relative" as "relative",
  },
  dragActive: {
    borderColor: "#4299e1",
    backgroundColor: "#ebf8ff",
  },
  successBorder: {
    borderColor: "#48bb78",
    backgroundColor: "#f0fff4",
  },
  input: {
    display: "none",
  },
  content: {
    textAlign: "center" as "center",
    pointerEvents: "none" as "none",
  },
  text: {
    fontSize: "1.1rem",
    fontWeight: "bold",
    color: "#4a5568",
    margin: "0 0 8px 0",
  },
  subText: {
    fontSize: "0.9rem",
    color: "#718096",
  },
  progressContainer: {
    width: "80%",
    margin: "0 auto",
  },
  progressBarBg: {
    height: "10px",
    width: "100%",
    backgroundColor: "#e2e8f0",
    borderRadius: "5px",
    overflow: "hidden",
    marginTop: "10px",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#4299e1",
    transition: "width 0.2s ease",
  },
  percentage: {
    marginTop: "5px",
    fontSize: "0.8rem",
    color: "#4a5568",
  },
  resetButton: {
    marginTop: "10px",
    padding: "6px 12px",
    border: "1px solid #cbd5e0",
    borderRadius: "4px",
    background: "white",
    cursor: "pointer",
    pointerEvents: "auto" as "auto",
    color: "#4a5568",
  },
  result: {
    marginTop: "10px",
  },
};

export default MediaUploaderDragAndDrop;

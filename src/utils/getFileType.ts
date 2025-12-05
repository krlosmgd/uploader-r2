export function getFileType(fileName: string): "image" | "video" | "unknown" {
  const ext = fileName.split(".").pop()?.toLowerCase();

  if (!ext) return "unknown";

  const imageExt = ["jpg", "jpeg", "png", "webp", "gif"];
  const videoExt = ["mp4", "mov", "mkv", "avi", "webm", "m3u8"];

  if (imageExt.includes(ext)) return "image";
  if (videoExt.includes(ext)) return "video";

  return "unknown";
}
export async function uploadToR2(signedUrl: string, file: File): Promise<boolean> {
  try {
    const res = await fetch(signedUrl, {
      method: "PUT",
      headers: {
        "Content-Type": file.type
      },
      body: file
    });

    return res.ok;
  } catch (error) {
    console.error("Error subiendo a R2:", error);
    return false;
  }
}
export function downloadBytes(bytes: Uint8Array, filename: string, mime: string) {
    const copy = bytes.slice();
    const blob = new Blob([copy.buffer], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

/** Unicode compatibility normalization, optionally removing common overlay marks. */
export function fancyToPlainText(input: string, removeOverlays = false): string {
    if (typeof input !== "string" || !input.trim()) throw new Error("Enter text to convert.");
    if (typeof removeOverlays !== "boolean") throw new Error("Choose a valid overlay option.");
    const normalized = input.normalize("NFKC");
    return removeOverlays ? normalized.replace(/[\u0332\u0333\u0336\u0337\u0338]/g, "") : normalized;
}

export function utf8ToBase64(text: string): string {
    let binary = "";
    for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
    return btoa(binary);
}

export function base64ToUtf8(value: string): string {
    const clean = value.trim().replace(/-/g, "+").replace(/_/g, "/");
    const padded = clean + "=".repeat((4 - (clean.length % 4)) % 4);
    let binary: string;
    try {
        binary = atob(padded);
    } catch {
        throw new Error("That is not valid base64.");
    }
    return new TextDecoder("utf-8", { fatal: false }).decode(
        Uint8Array.from(binary, (char) => char.charCodeAt(0)),
    );
}

export function encodeUrl(text: string, component: boolean): string {
    return component ? encodeURIComponent(text) : encodeURI(text);
}

export function decodeUrl(text: string): string {
    try {
        return decodeURIComponent(text);
    } catch {
        throw new Error("That is not a valid encoded URL.");
    }
}

export async function hashText(
    text: string,
    algorithm: "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512" = "SHA-256",
): Promise<string> {
    const digest = await crypto.subtle.digest(algorithm, new TextEncoder().encode(text));
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

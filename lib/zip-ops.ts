import { strToU8, strFromU8, unzipSync, zipSync } from "fflate";

export function makeZip(files: { name: string; bytes: Uint8Array }[]): Uint8Array {
    if (files.length < 1) throw new Error("Add at least one file.");
    const record: Record<string, Uint8Array> = {};
    for (const file of files) {
        const name = file.name.trim() || "file";
        record[uniqueName(record, name)] = file.bytes;
    }
    return zipSync(record, { level: 6 });
}

export function extractZip(bytes: Uint8Array): { name: string; bytes: Uint8Array }[] {
    const unzipped = unzipSync(bytes);
    return Object.entries(unzipped).map(([name, data]) => ({ name, bytes: data }));
}

export function uniqueName(record: Record<string, Uint8Array>, name: string): string {
    if (!(name in record)) return name;
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : "";
    let i = 2;
    while (`${stem}-${i}${ext}` in record) i += 1;
    return `${stem}-${i}${ext}`;
}

export function textFile(name: string, text: string): { name: string; bytes: Uint8Array } {
    return { name, bytes: strToU8(text) };
}

export function decodeText(bytes: Uint8Array): string {
    return strFromU8(bytes);
}

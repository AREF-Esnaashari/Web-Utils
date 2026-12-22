import { MAX_QR_VERSION, generateQrMatrix, qrByteCapacity, qrMatrixToSvg } from "@/lib/qr-code";

export interface VcardFields {
    firstName?: string;
    lastName?: string;
    organization?: string;
    jobTitle?: string;
    mobilePhone?: string;
    workPhone?: string;
    email?: string;
    website?: string;
    street?: string;
    city?: string;
    region?: string;
    postalCode?: string;
    country?: string;
    note?: string;
}

export interface VcardQr {
    vcard: string;
    bytes: number;
    maxBytes: number;
    svg: string;
    modules: number;
}

export type VcardResult = { ok: true; data: VcardQr } | { ok: false; error: string };

/** Largest vCard payload (UTF-8 bytes) this QR encoder can hold. */
export const MAX_VCARD_BYTES = qrByteCapacity(MAX_QR_VERSION);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9 ()./-]{3,}$/;

/** Escape a vCard 3.0 text value (RFC 2426 section 5). */
export function escapeVcardText(value: string): string {
    return value
        .replace(/\\/g, "\\\\")
        .replace(/\r\n|\r|\n/g, "\\n")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,");
}

function clean(value: string | undefined): string {
    return (value ?? "").trim();
}

/** Build a vCard 3.0 string (CRLF line endings) from contact fields. Throws on invalid input. */
export function buildVcard(fields: VcardFields): string {
    const first = clean(fields.firstName);
    const last = clean(fields.lastName);
    const org = clean(fields.organization);
    if (!first && !last && !org) throw new Error("Enter a first name, last name or organisation.");

    const email = clean(fields.email);
    if (email && !EMAIL.test(email)) throw new Error(`"${email}" is not a valid email address.`);
    for (const [label, raw] of [["Mobile phone", fields.mobilePhone], ["Work phone", fields.workPhone]] as const) {
        const phone = clean(raw);
        if (phone && !PHONE.test(phone)) throw new Error(`${label} may contain digits, spaces, + ( ) . - only.`);
    }
    let website = clean(fields.website);
    if (website) {
        if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(website)) website = `https://${website}`;
        try {
            const url = new URL(website);
            if (!url.hostname.includes(".")) throw new Error("bad host");
        } catch {
            throw new Error(`"${clean(fields.website)}" is not a valid website address.`);
        }
    }

    const fullName = [first, last].filter(Boolean).join(" ") || org;
    const lines = ["BEGIN:VCARD", "VERSION:3.0"];
    lines.push(`N:${escapeVcardText(last)};${escapeVcardText(first)};;;`);
    lines.push(`FN:${escapeVcardText(fullName)}`);
    if (org) lines.push(`ORG:${escapeVcardText(org)}`);
    const title = clean(fields.jobTitle);
    if (title) lines.push(`TITLE:${escapeVcardText(title)}`);
    const mobile = clean(fields.mobilePhone);
    if (mobile) lines.push(`TEL;TYPE=CELL:${mobile}`);
    const work = clean(fields.workPhone);
    if (work) lines.push(`TEL;TYPE=WORK:${work}`);
    if (email) lines.push(`EMAIL;TYPE=INTERNET:${email}`);
    if (website) lines.push(`URL:${website}`);
    const address = [fields.street, fields.city, fields.region, fields.postalCode, fields.country].map(clean);
    if (address.some(Boolean)) {
        lines.push(`ADR;TYPE=WORK:;;${address.map(escapeVcardText).join(";")}`);
    }
    const note = clean(fields.note);
    if (note) lines.push(`NOTE:${escapeVcardText(note)}`);
    lines.push("END:VCARD");
    return lines.join("\r\n");
}

/** Build the vCard and encode it as a QR code SVG. */
export function buildVcardQr(fields: VcardFields, foreground = "#000000", background = "#ffffff"): VcardResult {
    try {
        const vcard = buildVcard(fields);
        const bytes = new TextEncoder().encode(vcard).length;
        if (bytes > MAX_VCARD_BYTES) {
            throw new Error(
                `This contact is ${bytes} bytes; a QR code here holds up to ${MAX_VCARD_BYTES}. Shorten the note or address, or remove optional fields.`,
            );
        }
        const matrix = generateQrMatrix(vcard, { maxVersion: MAX_QR_VERSION });
        return {
            ok: true,
            data: { vcard, bytes, maxBytes: MAX_VCARD_BYTES, svg: qrMatrixToSvg(matrix, foreground, background), modules: matrix.length },
        };
    } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
}

/**
 * PDF Standard Security Handler: AES-128 (revision 4) encryption, and decryption
 * of RC4 (revisions 2 and 3), AES-128 (revision 4) and AES-256 (revision 6).
 * Objects are walked with pdf-lib's low-level API; crypto uses WebCrypto plus
 * small MD5 and RC4 implementations, which WebCrypto does not offer.
 */

import { PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName, PDFNumber, PDFRawStream, PDFRef, PDFString, type PDFObject } from "pdf-lib";

/* ---------- primitives ---------- */

export function md5(data: Uint8Array): Uint8Array {
    const s = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
    const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) >>> 0);
    const len = data.length;
    const padded = new Uint8Array(((len + 8) >> 6) * 64 + 64);
    padded.set(data);
    padded[len] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padded.length - 8, (len * 8) >>> 0, true);
    view.setUint32(padded.length - 4, Math.floor((len * 8) / 2 ** 32), true);
    let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    for (let off = 0; off < padded.length; off += 64) {
        let A = a0, B = b0, C = c0, D = d0;
        for (let i = 0; i < 64; i++) {
            let F: number, g: number;
            if (i < 16) [F, g] = [(B & C) | (~B & D), i];
            else if (i < 32) [F, g] = [(D & B) | (~D & C), (5 * i + 1) % 16];
            else if (i < 48) [F, g] = [B ^ C ^ D, (3 * i + 5) % 16];
            else [F, g] = [C ^ (B | ~D), (7 * i) % 16];
            F = (F + A + K[i] + view.getUint32(off + g * 4, true)) >>> 0;
            A = D;
            D = C;
            C = B;
            B = (B + ((F << s[i]) | (F >>> (32 - s[i])))) >>> 0;
        }
        a0 = (a0 + A) >>> 0;
        b0 = (b0 + B) >>> 0;
        c0 = (c0 + C) >>> 0;
        d0 = (d0 + D) >>> 0;
    }
    const out = new Uint8Array(16);
    const ov = new DataView(out.buffer);
    [a0, b0, c0, d0].forEach((v, i) => ov.setUint32(i * 4, v, true));
    return out;
}

export function rc4(key: Uint8Array, data: Uint8Array): Uint8Array {
    const S = new Uint8Array(256).map((_, i) => i);
    for (let i = 0, j = 0; i < 256; i++) {
        j = (j + S[i] + key[i % key.length]) & 255;
        [S[i], S[j]] = [S[j], S[i]];
    }
    const out = new Uint8Array(data.length);
    for (let k = 0, i = 0, j = 0; k < data.length; k++) {
        i = (i + 1) & 255;
        j = (j + S[i]) & 255;
        [S[i], S[j]] = [S[j], S[i]];
        out[k] = data[k] ^ S[(S[i] + S[j]) & 255];
    }
    return out;
}

const concat = (...parts: Uint8Array[]) => {
    const out = new Uint8Array(parts.reduce((s, p) => s + p.length, 0));
    let o = 0;
    for (const p of parts) {
        out.set(p, o);
        o += p.length;
    }
    return out;
};

const PAD = new Uint8Array([0x28, 0xbf, 0x4e, 0x5e, 0x4e, 0x75, 0x8a, 0x41, 0x64, 0x00, 0x4e, 0x56, 0xff, 0xfa, 0x01, 0x08, 0x2e, 0x2e, 0x00, 0xb6, 0xd0, 0x68, 0x3e, 0x80, 0x2f, 0x0c, 0xa9, 0xfe, 0x64, 0x53, 0x69, 0x7a]);
const padPassword = (pw: string) => {
    const b = new Uint8Array(32);
    const raw = latin1(pw).subarray(0, 32);
    b.set(raw);
    b.set(PAD.subarray(0, 32 - raw.length), raw.length);
    return b;
};
const latin1 = (s: string) => Uint8Array.from(s, (c) => c.charCodeAt(0) & 255);
const le32 = (n: number) => new Uint8Array([n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255]);

async function aesCbc(key: Uint8Array, iv: Uint8Array, data: Uint8Array, encrypt: boolean): Promise<Uint8Array> {
    const k = await crypto.subtle.importKey("raw", key as BufferSource, "AES-CBC", false, [encrypt ? "encrypt" : "decrypt"]);
    const r = encrypt ? await crypto.subtle.encrypt({ name: "AES-CBC", iv: iv as BufferSource }, k, data as BufferSource) : await crypto.subtle.decrypt({ name: "AES-CBC", iv: iv as BufferSource }, k, data as BufferSource);
    return new Uint8Array(r);
}

/** AES-CBC without padding: WebCrypto always pads, so add (encrypt) or forge (decrypt) one padding block. */
async function aesCbcRaw(key: Uint8Array, iv: Uint8Array, data: Uint8Array, encrypt: boolean): Promise<Uint8Array> {
    if (encrypt) return (await aesCbc(key, iv, data, true)).subarray(0, data.length);
    const last = data.length ? data.subarray(data.length - 16) : iv;
    const padBlock = (await aesCbc(key, last, new Uint8Array(16).fill(16), true)).subarray(0, 16);
    return aesCbc(key, iv, concat(data, padBlock), false);
}

/* ---------- key derivation ---------- */

interface Handler {
    revision: number;
    key: Uint8Array;
    aes: boolean;
    /** Identity filter for strings or streams (crypt filter "None"). */
    identity?: boolean;
}

function computeKeyR4(password: string, O: Uint8Array, P: number, id: Uint8Array, R: number, length: number, encryptMetadata: boolean): Uint8Array {
    let h = md5(concat(padPassword(password), O, le32(P), id, R >= 4 && !encryptMetadata ? new Uint8Array([255, 255, 255, 255]) : new Uint8Array()));
    const n = R >= 3 ? length / 8 : 5;
    if (R >= 3) for (let i = 0; i < 50; i++) h = md5(h.subarray(0, n));
    return h.subarray(0, n);
}

function userHash(key: Uint8Array, id: Uint8Array, R: number): Uint8Array {
    if (R === 2) return rc4(key, PAD);
    let h = rc4(key, md5(concat(PAD, id)));
    for (let i = 1; i <= 19; i++) h = rc4(key.map((b) => b ^ i), h);
    return concat(h, new Uint8Array(16));
}

function ownerKey(owner: string, R: number, length: number): Uint8Array {
    let h = md5(padPassword(owner));
    if (R >= 3) for (let i = 0; i < 50; i++) h = md5(h);
    return h.subarray(0, R >= 3 ? length / 8 : 5);
}

function ownerValue(owner: string, user: string, R: number, length: number): Uint8Array {
    const k = ownerKey(owner || user, R, length);
    let o = rc4(k, padPassword(user));
    if (R >= 3) for (let i = 1; i <= 19; i++) o = rc4(k.map((b) => b ^ i), o);
    return o;
}

/** Recover the user password bytes from the owner password (R2–R4). */
function userFromOwner(owner: string, O: Uint8Array, R: number, length: number): string {
    const k = ownerKey(owner, R, length);
    let u = O;
    if (R === 2) u = rc4(k, O);
    else for (let i = 19; i >= 0; i--) u = rc4(k.map((b) => b ^ i), u);
    return String.fromCharCode(...u);
}

async function sha(algo: string, data: Uint8Array): Promise<Uint8Array> {
    return new Uint8Array(await crypto.subtle.digest(algo, data as BufferSource));
}

/** ISO 32000-2 algorithm 2.B (revision 6 hash). */
async function hash2B(password: Uint8Array, salt: Uint8Array, udata: Uint8Array): Promise<Uint8Array> {
    let K = await sha("SHA-256", concat(password, salt, udata));
    for (let round = 0; ; round++) {
        const block = concat(password, K, udata);
        const K1 = new Uint8Array(block.length * 64);
        for (let i = 0; i < 64; i++) K1.set(block, i * block.length);
        const E = await aesCbcRaw(K.subarray(0, 16), K.subarray(16, 32), K1, true);
        let mod = 0;
        for (let i = 0; i < 16; i++) mod = (mod * 256 + E[i]) % 3;
        K = await sha(mod === 0 ? "SHA-256" : mod === 1 ? "SHA-384" : "SHA-512", E);
        if (round >= 63 && E[E.length - 1] <= round - 32) break;
    }
    return K.subarray(0, 32);
}

const bytesOf = (o: PDFObject | undefined): Uint8Array => {
    if (o instanceof PDFString || o instanceof PDFHexString) return o.asBytes();
    return new Uint8Array();
};

async function openHandler(doc: PDFDocument, password: string): Promise<Handler> {
    const enc = doc.context.lookup(doc.context.trailerInfo.Encrypt, PDFDict);
    const filter = enc.get(PDFName.of("Filter"));
    if (filter !== PDFName.of("Standard")) throw new Error("This PDF uses a certificate or custom security handler, which cannot be removed here.");
    const V = (enc.get(PDFName.of("V")) as PDFNumber | undefined)?.asNumber() ?? 0;
    const R = (enc.get(PDFName.of("R")) as PDFNumber).asNumber();
    const P = (enc.get(PDFName.of("P")) as PDFNumber).asNumber() | 0;
    const O = bytesOf(enc.get(PDFName.of("O"))), U = bytesOf(enc.get(PDFName.of("U")));
    let length = (enc.get(PDFName.of("Length")) as PDFNumber | undefined)?.asNumber() ?? 40;
    let aes = false;
    const cf = enc.get(PDFName.of("CF"));
    if (V >= 4 && cf instanceof PDFDict) {
        const stmf = enc.get(PDFName.of("StmF")) as PDFName | undefined;
        const filterDict = stmf && stmf !== PDFName.of("Identity") ? (cf.get(stmf) as PDFDict | undefined) : undefined;
        const cfm = filterDict?.get(PDFName.of("CFM"));
        aes = cfm === PDFName.of("AESV2") || cfm === PDFName.of("AESV3");
        const l = (filterDict?.get(PDFName.of("Length")) as PDFNumber | undefined)?.asNumber();
        if (l) length = l <= 32 ? l * 8 : l;
        else if (V === 4) length = 128;
    }
    const encMetaObj = enc.get(PDFName.of("EncryptMetadata"));
    const encryptMetadata = !(encMetaObj && encMetaObj.toString() === "false");
    const idArr = doc.context.trailerInfo.ID;
    const id = idArr instanceof PDFArray ? bytesOf(idArr.get(0)) : new Uint8Array();
    if (R === 5 || R === 6) {
        const pw = new TextEncoder().encode(password.normalize("NFKC")).subarray(0, 127);
        const OE = bytesOf(enc.get(PDFName.of("OE"))), UE = bytesOf(enc.get(PDFName.of("UE")));
        const h = (p: Uint8Array, salt: Uint8Array, u: Uint8Array) => (R === 6 ? hash2B(p, salt, u) : sha("SHA-256", concat(p, salt, u)));
        const zero = new Uint8Array(16);
        if (eq(await h(pw, O.subarray(32, 40), U.subarray(0, 48)), O.subarray(0, 32))) {
            const ik = await h(pw, O.subarray(40, 48), U.subarray(0, 48));
            return { revision: R, key: await aesCbcRaw(ik, zero, OE, false), aes: true };
        }
        if (eq(await h(pw, U.subarray(32, 40), new Uint8Array()), U.subarray(0, 32))) {
            const ik = await h(pw, U.subarray(40, 48), new Uint8Array());
            return { revision: R, key: await aesCbcRaw(ik, zero, UE, false), aes: true };
        }
        throw new Error(password ? "That password is not correct." : "This PDF needs a password to open. Enter it.");
    }
    const tryUser = (pw: string) => {
        const key = computeKeyR4(pw, O, P, id, R, length, encryptMetadata);
        const check = userHash(key, id, R);
        return eq(check.subarray(0, R === 2 ? 32 : 16), U.subarray(0, R === 2 ? 32 : 16)) ? key : null;
    };
    const key = tryUser(password) ?? tryUser(userFromOwner(password, O, R, length));
    if (!key) throw new Error(password ? "That password is not correct." : "This PDF needs a password to open. Enter it.");
    return { revision: R, key, aes };
}

const eq = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((v, i) => v === b[i]);

function objectKey(h: Handler, ref: PDFRef): Uint8Array {
    if (h.revision >= 5) return h.key;
    const extra = concat(new Uint8Array([ref.objectNumber & 255, (ref.objectNumber >> 8) & 255, (ref.objectNumber >> 16) & 255, ref.generationNumber & 255, (ref.generationNumber >> 8) & 255]), h.aes ? new Uint8Array([0x73, 0x41, 0x6c, 0x54]) : new Uint8Array());
    return md5(concat(h.key, extra)).subarray(0, Math.min(16, h.key.length + 5));
}

async function decryptBytes(h: Handler, ref: PDFRef, data: Uint8Array): Promise<Uint8Array> {
    const k = objectKey(h, ref);
    if (!h.aes) return rc4(k, data);
    if (data.length < 32 || data.length % 16) return data.length < 16 ? new Uint8Array() : data;
    try {
        return await aesCbc(k, data.subarray(0, 16), data.subarray(16), false);
    } catch {
        return data;
    }
}

async function encryptBytes(key: Uint8Array, ref: PDFRef, data: Uint8Array): Promise<Uint8Array> {
    const k = objectKey({ revision: 4, key, aes: true }, ref);
    const iv = crypto.getRandomValues(new Uint8Array(16));
    return concat(iv, await aesCbc(k, iv, data, true));
}

/** Apply fn to every string inside obj (recursively), replacing it in place. */
async function mapStrings(obj: PDFObject, fn: (b: Uint8Array) => Promise<Uint8Array>): Promise<PDFObject> {
    if (obj instanceof PDFString || obj instanceof PDFHexString) return PDFHexString.of(Array.from(await fn(obj.asBytes()), (b) => b.toString(16).padStart(2, "0")).join(""));
    if (obj instanceof PDFArray) {
        for (let i = 0; i < obj.size(); i++) obj.set(i, await mapStrings(obj.get(i), fn));
        return obj;
    }
    if (obj instanceof PDFDict) {
        for (const [k, v] of obj.entries()) obj.set(k, await mapStrings(v, fn));
        return obj;
    }
    return obj;
}

async function walk(doc: PDFDocument, skip: PDFRef | undefined, fn: (ref: PDFRef, data: Uint8Array) => Promise<Uint8Array>): Promise<void> {
    for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
        if (skip && ref === skip) continue;
        if (obj instanceof PDFRawStream) {
            const type = obj.dict.get(PDFName.of("Type"));
            if (type === PDFName.of("XRef")) continue;
            const contents = await fn(ref, obj.contents);
            await mapStrings(obj.dict, (b) => fn(ref, b));
            doc.context.assign(ref, PDFRawStream.of(obj.dict, contents));
        } else await mapStrings(obj, (b) => fn(ref, b));
    }
}

export async function isEncrypted(bytes: Uint8Array): Promise<boolean> {
    const doc = await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });
    return !!doc.context.trailerInfo.Encrypt;
}

/** Remove encryption. Throws when the password is wrong or the file uses object streams pdf-lib cannot read encrypted. */
export async function decryptPdf(bytes: Uint8Array, password: string): Promise<Uint8Array> {
    let doc: PDFDocument;
    try {
        doc = await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false, throwOnInvalidObject: false });
    } catch {
        throw new Error("COMPRESSED");
    }
    if (!doc.context.trailerInfo.Encrypt) throw new Error("This PDF is not password-protected.");
    const handler = await openHandler(doc, password);
    const encRef = doc.context.trailerInfo.Encrypt instanceof PDFRef ? doc.context.trailerInfo.Encrypt : undefined;
    await walk(doc, encRef, (ref, data) => decryptBytes(handler, ref, data));
    doc.context.trailerInfo.Encrypt = undefined;
    if (encRef) doc.context.delete(encRef);
    try {
        doc.getPages();
    } catch {
        throw new Error("COMPRESSED");
    }
    return doc.save({ useObjectStreams: false });
}

export const PERMISSIONS = { print: 1 << 2, modify: 1 << 3, copy: 1 << 4, annotate: 1 << 5, fillForms: 1 << 8, extract: 1 << 9, assemble: 1 << 10, printHigh: 1 << 11 };

/** Encrypt with AES-128 (V4/R4, AESV2). An empty user password opens without asking but keeps the permission limits. */
export async function encryptPdf(bytes: Uint8Array, userPassword: string, ownerPassword: string, allow: Partial<Record<keyof typeof PERMISSIONS, boolean>> = {}): Promise<Uint8Array> {
    const clean = await PDFDocument.load(bytes, { updateMetadata: false });
    const plain = await clean.save({ useObjectStreams: false });
    const doc = await PDFDocument.load(plain, { updateMetadata: false });
    // Reserved bits 7–8 and 13–32 are set; bits 1–2 are clear; the rest grant permissions.
    let P = 0xfffff0c0;
    for (const [k, bit] of Object.entries(PERMISSIONS)) if (allow[k as keyof typeof PERMISSIONS] !== false) P |= bit;
    P |= 0;
    const R = 4, length = 128;
    const id = crypto.getRandomValues(new Uint8Array(16));
    const O = ownerValue(ownerPassword || userPassword || Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16)).join(""), userPassword, R, length);
    const key = computeKeyR4(userPassword, O, P, id, R, length, true);
    const U = userHash(key, id, R);
    await walk(doc, undefined, (ref, data) => encryptBytes(key, ref, data));
    const hex = (b: Uint8Array) => PDFHexString.of(Array.from(b, (x) => x.toString(16).padStart(2, "0")).join(""));
    const stdCF = doc.context.obj({ CFM: "AESV2", Length: 16, AuthEvent: "DocOpen" });
    const encDict = doc.context.obj({ Filter: "Standard", V: 4, R, Length: 128, P, O: hex(O), U: hex(U), StmF: "StdCF", StrF: "StdCF", CF: { StdCF: stdCF } });
    doc.context.trailerInfo.Encrypt = doc.context.register(encDict);
    doc.context.trailerInfo.ID = doc.context.obj([hex(id), hex(id)]);
    return doc.save({ useObjectStreams: false });
}

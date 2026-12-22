/** Small DER reader and writer for X.509 certificates, CSRs and SSH keys. Uses WebCrypto only. */

type Fields = Record<string, string>;

export interface Asn1 {
    tag: number;
    /** Offset of the value inside the source bytes. */
    start: number;
    end: number;
    bytes: Uint8Array;
    children?: Asn1[];
}

export function parseDer(bytes: Uint8Array, offset = 0, end = bytes.length): Asn1[] {
    const out: Asn1[] = [];
    let o = offset;
    while (o < end) {
        const tag = bytes[o++];
        let len = bytes[o++];
        if (len & 0x80) {
            const n = len & 0x7f;
            if (n === 0 || n > 4) throw new Error("Unsupported DER length.");
            len = 0;
            for (let i = 0; i < n; i++) len = len * 256 + bytes[o++];
        }
        if (o + len > end) throw new Error("The DER data is truncated.");
        const node: Asn1 = { tag, start: o, end: o + len, bytes: bytes.subarray(o, o + len) };
        if (tag & 0x20) node.children = parseDer(bytes, o, o + len);
        else if (tag === 0x03 && len > 1 && bytes[o] === 0) {
            // BIT STRINGs often wrap DER (public keys, extensions); expose children when they parse.
            try {
                node.children = parseDer(bytes, o + 1, o + len);
            } catch {
                /* plain bit string */
            }
        } else if (tag === 0x04) {
            try {
                node.children = parseDer(bytes, o, o + len);
            } catch {
                /* plain octet string */
            }
        }
        out.push(node);
        o += len;
    }
    return out;
}

export function pemToDer(text: string): { label: string; der: Uint8Array }[] {
    const blocks = [...text.matchAll(/-----BEGIN ([A-Z0-9 ]+)-----([\s\S]*?)-----END \1-----/g)];
    if (!blocks.length) {
        const raw = text.replace(/\s+/g, "");
        if (/^[A-Za-z0-9+/=]+$/.test(raw) && raw.length > 40) return [{ label: "CERTIFICATE", der: base64ToBytes(raw) }];
        throw new Error("Paste a PEM block that starts with -----BEGIN CERTIFICATE-----.");
    }
    return blocks.map((m) => ({ label: m[1], der: base64ToBytes(m[2].replace(/\s+/g, "")) }));
}

export function base64ToBytes(b64: string): Uint8Array {
    const bin = atob(b64);
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

export function bytesToBase64(bytes: Uint8Array): string {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
}

export function toPem(label: string, der: Uint8Array): string {
    return `-----BEGIN ${label}-----\n${bytesToBase64(der).replace(/.{1,64}/g, "$&\n")}-----END ${label}-----`;
}

const hex = (b: Uint8Array, sep = ":") => Array.from(b, (x) => x.toString(16).padStart(2, "0").toUpperCase()).join(sep);

const OIDS: Record<string, string> = {
    "2.5.4.3": "CN", "2.5.4.6": "C", "2.5.4.7": "L", "2.5.4.8": "ST", "2.5.4.10": "O", "2.5.4.11": "OU", "2.5.4.5": "serialNumber",
    "1.2.840.113549.1.9.1": "emailAddress", "1.2.840.113549.1.1.1": "RSA", "1.2.840.10045.2.1": "EC", "1.3.101.112": "Ed25519",
    "1.2.840.113549.1.1.11": "sha256WithRSAEncryption", "1.2.840.113549.1.1.12": "sha384WithRSAEncryption", "1.2.840.113549.1.1.13": "sha512WithRSAEncryption",
    "1.2.840.113549.1.1.5": "sha1WithRSAEncryption", "1.2.840.10045.4.3.2": "ecdsa-with-SHA256", "1.2.840.10045.4.3.3": "ecdsa-with-SHA384",
    "1.2.840.10045.3.1.7": "P-256", "1.3.132.0.34": "P-384", "1.3.132.0.35": "P-521",
    "2.5.29.17": "subjectAltName", "2.5.29.19": "basicConstraints", "2.5.29.15": "keyUsage", "2.5.29.37": "extKeyUsage",
    "2.5.29.14": "subjectKeyIdentifier", "2.5.29.35": "authorityKeyIdentifier", "2.5.29.31": "cRLDistributionPoints", "1.3.6.1.5.5.7.1.1": "authorityInfoAccess",
    "2.5.29.32": "certificatePolicies", "1.3.6.1.4.1.11129.2.4.2": "signedCertificateTimestamps",
    "1.3.6.1.5.5.7.3.1": "serverAuth", "1.3.6.1.5.5.7.3.2": "clientAuth", "1.3.6.1.5.5.7.3.3": "codeSigning", "1.3.6.1.5.5.7.3.4": "emailProtection",
};

export function decodeOid(b: Uint8Array): string {
    const parts = [Math.floor(b[0] / 40), b[0] % 40];
    let v = 0;
    for (let i = 1; i < b.length; i++) {
        v = v * 128 + (b[i] & 0x7f);
        if (!(b[i] & 0x80)) {
            parts.push(v);
            v = 0;
        }
    }
    return parts.join(".");
}

const oidName = (b: Uint8Array) => {
    const o = decodeOid(b);
    return OIDS[o] ?? o;
};

function str(node: Asn1): string {
    if (node.tag === 0x1e) {
        let s = "";
        for (let i = 0; i + 1 < node.bytes.length; i += 2) s += String.fromCharCode((node.bytes[i] << 8) | node.bytes[i + 1]);
        return s;
    }
    return new TextDecoder().decode(node.bytes);
}

function name(node: Asn1): string {
    return (node.children ?? [])
        .flatMap((set) => set.children ?? [])
        .map((atv) => `${oidName(atv.children![0].bytes)}=${str(atv.children![1])}`)
        .join(", ");
}

function time(node: Asn1): Date {
    const s = str(node);
    const full = node.tag === 0x17 ? (Number(s.slice(0, 2)) >= 50 ? "19" : "20") + s : s;
    return new Date(Date.UTC(+full.slice(0, 4), +full.slice(4, 6) - 1, +full.slice(6, 8), +full.slice(8, 10), +full.slice(10, 12), +full.slice(12, 14)));
}

function keyInfo(spki: Asn1): string {
    const alg = spki.children![0].children!;
    const kind = oidName(alg[0].bytes);
    if (kind === "RSA") {
        const rsa = spki.children![1].children?.[0]?.children;
        if (rsa) {
            let n = rsa[0].bytes;
            while (n[0] === 0) n = n.subarray(1);
            return `RSA ${n.length * 8} bit`;
        }
    }
    if (kind === "EC" && alg[1]) return `EC ${oidName(alg[1].bytes)}`;
    return kind;
}

function extensions(exts: Asn1[]): string[] {
    const lines: string[] = [];
    for (const ext of exts) {
        const parts = ext.children!;
        const id = oidName(parts[0].bytes);
        const critical = parts.length === 3 && parts[1].tag === 0x01 && parts[1].bytes[0] !== 0;
        const value = parts[parts.length - 1].children?.[0];
        let text = "";
        if (id === "subjectAltName" && value?.children) {
            text = value.children
                .map((g) => {
                    const t = g.tag & 0x1f;
                    if (t === 2) return `DNS:${str(g)}`;
                    if (t === 1) return `email:${str(g)}`;
                    if (t === 6) return `URI:${str(g)}`;
                    if (t === 7) return `IP:${g.bytes.length === 4 ? Array.from(g.bytes).join(".") : hex(g.bytes)}`;
                    return `[${t}]`;
                })
                .join(", ");
        } else if (id === "basicConstraints") {
            const kids = value?.children ?? [];
            text = `CA: ${kids[0]?.tag === 0x01 && kids[0].bytes[0] ? "yes" : "no"}${kids.find((k) => k.tag === 0x02) ? `, path length ${kids.find((k) => k.tag === 0x02)!.bytes[0]}` : ""}`;
        } else if (id === "extKeyUsage" && value?.children) {
            text = value.children.map((k) => oidName(k.bytes)).join(", ");
        } else if (id === "keyUsage" && value) {
            const names = ["digitalSignature", "nonRepudiation", "keyEncipherment", "dataEncipherment", "keyAgreement", "keyCertSign", "cRLSign", "encipherOnly", "decipherOnly"];
            const bits = value.bytes.subarray(1);
            text = names.filter((_, i) => bits[i >> 3] & (0x80 >> (i & 7))).join(", ");
        } else if (id === "subjectKeyIdentifier" && value) {
            text = hex(value.bytes);
        }
        lines.push(`  ${id}${critical ? " (critical)" : ""}${text ? `: ${text}` : ""}`);
    }
    return lines;
}

async function fingerprint(der: Uint8Array, algo: "SHA-1" | "SHA-256"): Promise<string> {
    return hex(new Uint8Array(await crypto.subtle.digest(algo, der as BufferSource)));
}

async function describeCert(der: Uint8Array, now: Date): Promise<string> {
    const cert = parseDer(der)[0];
    const tbs = cert.children![0].children!;
    let i = 0;
    let version = 1;
    if (tbs[0].tag === 0xa0) {
        version = tbs[0].children![0].bytes[0] + 1;
        i = 1;
    }
    const serial = tbs[i], sigAlg = tbs[i + 1], issuer = tbs[i + 2], validity = tbs[i + 3], subject = tbs[i + 4], spki = tbs[i + 5];
    const from = time(validity.children![0]), to = time(validity.children![1]);
    const days = Math.floor((to.getTime() - now.getTime()) / 86400000);
    const extWrap = tbs.find((n) => n.tag === 0xa3);
    const lines = [
        `Subject: ${name(subject)}`,
        `Issuer: ${name(issuer)}`,
        `Self-signed: ${name(subject) === name(issuer) ? "yes" : "no"}`,
        `Version: ${version}`,
        `Serial: ${hex(serial.bytes[0] === 0 && serial.bytes.length > 1 ? serial.bytes.subarray(1) : serial.bytes)}`,
        `Valid from: ${from.toISOString()}`,
        `Valid to: ${to.toISOString()}`,
        `Status: ${now < from ? "not yet valid" : days < 0 ? `expired ${-days} days ago` : `valid, ${days} days left`}`,
        `Public key: ${keyInfo(spki)}`,
        `Signature: ${oidName(sigAlg.children![0].bytes)}`,
        `SHA-256 fingerprint: ${await fingerprint(der, "SHA-256")}`,
        `SHA-1 fingerprint: ${await fingerprint(der, "SHA-1")}`,
    ];
    const exts = extWrap?.children?.[0]?.children;
    if (exts?.length) lines.push("Extensions:", ...extensions(exts));
    return lines.join("\n");
}

function describeCsr(der: Uint8Array): string {
    const info = parseDer(der)[0].children![0].children!;
    const lines = ["Certificate signing request", `Subject: ${name(info[1])}`, `Public key: ${keyInfo(info[2])}`];
    const attrs = info[3]?.children ?? [];
    for (const attr of attrs) {
        if (decodeOid(attr.children![0].bytes) === "1.2.840.113549.1.9.14") {
            const exts = attr.children![1].children?.[0]?.children;
            if (exts) lines.push("Requested extensions:", ...extensions(exts));
        }
    }
    return lines.join("\n");
}

/** Decode PEM certificates (a whole chain works) or a CSR into readable fields. */
export async function decodeCertificate(fields: Fields, now = new Date()): Promise<string> {
    const blocks = pemToDer(fields.pem ?? fields.text ?? "");
    const out: string[] = [];
    for (const [n, b] of blocks.entries()) {
        const head = blocks.length > 1 ? `#${n + 1} ` : "";
        try {
            if (b.label.includes("REQUEST")) out.push(head + describeCsr(b.der));
            else if (b.label.includes("CERTIFICATE")) out.push(head + (await describeCert(b.der, now)));
            else out.push(`${head}${b.label}: not a certificate; skipped.`);
        } catch {
            throw new Error(`Block ${n + 1} is not a valid certificate.`);
        }
    }
    return out.join("\n\n");
}

/* ---------- DER writer ---------- */

function len(n: number): number[] {
    if (n < 0x80) return [n];
    const out: number[] = [];
    while (n) {
        out.unshift(n & 255);
        n >>= 8;
    }
    return [0x80 | out.length, ...out];
}

export function tlv(tag: number, ...parts: (Uint8Array | number[])[]): Uint8Array {
    const body = parts.flatMap((p) => Array.from(p));
    return new Uint8Array([tag, ...len(body.length), ...body]);
}

export function encodeOid(oid: string): Uint8Array {
    const p = oid.split(".").map(Number);
    const out = [p[0] * 40 + p[1]];
    for (const v of p.slice(2)) {
        const chunk = [v & 0x7f];
        let x = Math.floor(v / 128);
        while (x) {
            chunk.unshift((x & 0x7f) | 0x80);
            x = Math.floor(x / 128);
        }
        out.push(...chunk);
    }
    return tlv(0x06, out);
}

const utf8 = (s: string) => new TextEncoder().encode(s);
const seq = (...p: Uint8Array[]) => tlv(0x30, ...p);

/** ECDSA signatures from WebCrypto are r||s; X.509 wants a DER SEQUENCE of two INTEGERs. */
function rawToDerSig(raw: Uint8Array): Uint8Array {
    const half = raw.length / 2;
    const int = (b: Uint8Array) => {
        let i = 0;
        while (i < b.length - 1 && b[i] === 0) i++;
        const v = b.subarray(i);
        return tlv(0x02, v[0] & 0x80 ? [0, ...v] : v);
    };
    return seq(int(raw.subarray(0, half)), int(raw.subarray(half)));
}

/** Generate a key pair and a PKCS#10 certificate signing request. */
export async function generateCsr(fields: Fields): Promise<string> {
    const cn = (fields.cn ?? "").trim();
    if (!cn) throw new Error("Enter the common name, usually the domain name.");
    const attrs: [string, string, number][] = [
        ["2.5.4.6", (fields.c ?? "").trim().toUpperCase(), 0x13],
        ["2.5.4.8", (fields.st ?? "").trim(), 0x0c],
        ["2.5.4.7", (fields.l ?? "").trim(), 0x0c],
        ["2.5.4.10", (fields.o ?? "").trim(), 0x0c],
        ["2.5.4.11", (fields.ou ?? "").trim(), 0x0c],
        ["2.5.4.3", cn, 0x0c],
        ["1.2.840.113549.1.9.1", (fields.email ?? "").trim(), 0x16],
    ];
    if (attrs[0][1] && !/^[A-Z]{2}$/.test(attrs[0][1])) throw new Error("The country must be a two-letter code such as US or DE.");
    const subject = seq(...attrs.filter((a) => a[1]).map(([oid, v, tag]) => tlv(0x31, seq(encodeOid(oid), tlv(tag, utf8(v))))));
    const sans = (fields.san ?? "")
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
    if (!sans.includes(cn) && /^[\w*.-]+\.[a-z]{2,}$/i.test(cn)) sans.unshift(cn);
    const sanExt = sans.length
        ? tlv(0xa0, seq(encodeOid("1.2.840.113549.1.9.14"), tlv(0x31, seq(seq(encodeOid("2.5.29.17"), tlv(0x04, seq(...sans.map((s) => (/^\d+\.\d+\.\d+\.\d+$/.test(s) ? tlv(0x87, s.split(".").map(Number)) : tlv(0x82, utf8(s)))))))))))
        : tlv(0xa0);

    const kind = fields.key || "ec-p256";
    let keyPair: CryptoKeyPair;
    let sigAlg: Uint8Array;
    let signParams: AlgorithmIdentifier | EcdsaParams;
    if (kind.startsWith("rsa")) {
        const bits = Number(kind.slice(4)) || 2048;
        keyPair = (await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: bits, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"])) as CryptoKeyPair;
        sigAlg = seq(encodeOid("1.2.840.113549.1.1.11"), new Uint8Array([5, 0]));
        signParams = "RSASSA-PKCS1-v1_5";
    } else {
        const curve = kind === "ec-p384" ? "P-384" : "P-256";
        keyPair = (await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: curve }, true, ["sign", "verify"])) as CryptoKeyPair;
        sigAlg = seq(encodeOid(curve === "P-384" ? "1.2.840.10045.4.3.3" : "1.2.840.10045.4.3.2"));
        signParams = { name: "ECDSA", hash: curve === "P-384" ? "SHA-384" : "SHA-256" };
    }
    const spki = new Uint8Array(await crypto.subtle.exportKey("spki", keyPair.publicKey));
    const info = seq(tlv(0x02, [0]), subject, spki, sanExt);
    let sig: Uint8Array = new Uint8Array(await crypto.subtle.sign(signParams, keyPair.privateKey, info as BufferSource));
    if (!kind.startsWith("rsa")) sig = rawToDerSig(sig);
    const csr = seq(info, sigAlg, tlv(0x03, [0], sig));
    const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", keyPair.privateKey));
    return `${toPem("CERTIFICATE REQUEST", csr)}\n\n${toPem("PRIVATE KEY", pkcs8)}\n\nKeep the private key secret. Send only the CERTIFICATE REQUEST block to your certificate authority.`;
}

/* ---------- SSH keys ---------- */

function sshString(b: Uint8Array): number[] {
    return [(b.length >>> 24) & 255, (b.length >>> 16) & 255, (b.length >>> 8) & 255, b.length & 255, ...b];
}

function mpint(b: Uint8Array): Uint8Array {
    let i = 0;
    while (i < b.length - 1 && b[i] === 0) i++;
    const v = b.subarray(i);
    return v[0] & 0x80 ? new Uint8Array([0, ...v]) : v;
}

const b64url = (s: string) => base64ToBytes(s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4));

async function sshFingerprint(blob: Uint8Array): Promise<string> {
    return "SHA256:" + bytesToBase64(new Uint8Array(await crypto.subtle.digest("SHA-256", blob as BufferSource))).replace(/=+$/, "");
}

/** Build an unencrypted openssh-key-v1 private key for Ed25519. */
function opensshEd25519(pub: Uint8Array, seed: Uint8Array, comment: string): string {
    const type = utf8("ssh-ed25519");
    const pubBlob = new Uint8Array([...sshString(type), ...sshString(pub)]);
    const check = crypto.getRandomValues(new Uint8Array(4));
    const priv = [...check, ...check, ...sshString(type), ...sshString(pub), ...sshString(new Uint8Array([...seed, ...pub])), ...sshString(utf8(comment))];
    for (let pad = 1; priv.length % 8; pad++) priv.push(pad);
    const none = utf8("none");
    const body = new Uint8Array([...utf8("openssh-key-v1"), 0, ...sshString(none), ...sshString(none), ...sshString(new Uint8Array()), 0, 0, 0, 1, ...sshString(pubBlob), ...sshString(new Uint8Array(priv))]);
    return toPem("OPENSSH PRIVATE KEY", body);
}

export async function generateSshKey(fields: Fields): Promise<string> {
    const comment = (fields.comment ?? "").trim() || "web-utils";
    const kind = fields.type || "ed25519";
    if (kind === "ed25519") {
        let pair: CryptoKeyPair;
        try {
            pair = (await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"])) as CryptoKeyPair;
        } catch {
            throw new Error("This browser cannot create Ed25519 keys. Choose RSA or update the browser.");
        }
        const pub = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
        const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", pair.privateKey));
        const seed = pkcs8.subarray(pkcs8.length - 32);
        const blob = new Uint8Array([...sshString(utf8("ssh-ed25519")), ...sshString(pub)]);
        return [`ssh-ed25519 ${bytesToBase64(blob)} ${comment}`, "", opensshEd25519(pub, seed, comment), "", `Fingerprint: ${await sshFingerprint(blob)}`].join("\n");
    }
    const bits = Number(kind.replace("rsa-", "")) || 3072;
    const pair = (await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: bits, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"])) as CryptoKeyPair;
    const jwk = await crypto.subtle.exportKey("jwk", pair.publicKey);
    const blob = new Uint8Array([...sshString(utf8("ssh-rsa")), ...sshString(mpint(b64url(jwk.e!))), ...sshString(mpint(b64url(jwk.n!)))]);
    const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", pair.privateKey));
    return [`ssh-rsa ${bytesToBase64(blob)} ${comment}`, "", toPem("PRIVATE KEY", pkcs8), "", `Fingerprint: ${await sshFingerprint(blob)}`, "OpenSSH 7.8 and later read this PKCS#8 private key directly."].join("\n");
}

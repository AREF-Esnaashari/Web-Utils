import { getKdfWasm } from "@/wasm/loader";

type Fields = Record<string, string>;

function randomSalt(length: number): Uint8Array {
    return crypto.getRandomValues(new Uint8Array(length));
}

function clampInt(value: string | undefined, fallback: number, min: number, max: number, label: string): number {
    const n = value === undefined || value.trim() === "" ? fallback : Number(value);
    if (!Number.isInteger(n) || n < min || n > max) throw new Error(`${label} must be a whole number from ${min} to ${max}.`);
    return n;
}

/** Hash or verify a password with bcrypt ($2b$). */
export async function bcryptTool(fields: Fields): Promise<string> {
    const password = fields.password ?? "";
    if (!password) throw new Error("Enter a password.");
    const kdf = await getKdfWasm();
    if (fields.mode === "verify") {
        const hash = (fields.hash ?? "").trim();
        if (!hash) throw new Error("Paste the bcrypt hash to check against.");
        return kdf.bcryptVerify(password, hash) ? "Match: the password fits this hash." : "No match: the password does not fit this hash.";
    }
    const cost = clampInt(fields.cost, 10, 4, 16, "Cost");
    return kdf.bcryptHash(password, cost, randomSalt(16));
}

/** Hash or verify a password with Argon2 and return the PHC string. */
export async function argon2Tool(fields: Fields): Promise<string> {
    const password = fields.password ?? "";
    if (!password) throw new Error("Enter a password.");
    const hash = (fields.hash ?? "").trim();
    if (fields.mode === "verify" && !hash.startsWith("$argon2")) throw new Error("Paste an Argon2 hash that starts with $argon2.");
    const kdf = await getKdfWasm();
    if (fields.mode === "verify") {
        return kdf.argon2Verify(password, hash) ? "Match: the password fits this hash." : "No match: the password does not fit this hash.";
    }
    const memory = clampInt(fields.memory, 19456, 8, 262144, "Memory (KiB)");
    const iterations = clampInt(fields.iterations, 2, 1, 20, "Iterations");
    const parallelism = clampInt(fields.parallelism, 1, 1, 8, "Parallelism");
    const length = clampInt(fields.length, 32, 4, 64, "Hash length");
    let salt: Uint8Array;
    if (fields.salt?.trim()) {
        salt = new TextEncoder().encode(fields.salt.trim());
        if (salt.length < 8) throw new Error("A custom salt needs at least 8 characters.");
    } else salt = randomSalt(16);
    return kdf.argon2Hash(password, salt, fields.variant || "argon2id", memory, iterations, parallelism, length);
}

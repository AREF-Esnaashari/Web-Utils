import type { WorkerHandlerContext } from "@/lib/workers/tool-worker-handler";

export const HASH_ALGORITHMS = [
    "MD5",
    "SHA-1",
    "SHA-224",
    "SHA-256",
    "SHA-384",
    "SHA-512",
    "SHA3-224",
    "SHA3-256",
    "SHA3-384",
    "SHA3-512",
    "RIPEMD-160",
    "BLAKE3",
] as const;

export type HashAlgorithm = (typeof HASH_ALGORITHMS)[number];

export type CrackJob =
    | {
          kind: "dictionary";
          algorithm: string;
          targetHex: string;
          words: string;
      }
    | {
          kind: "bruteforce";
          algorithm: string;
          targetHex: string;
          charset: string;
          startIdx: number;
          limit: number;
          batchSize: number;
      };

export interface CrackResult {
    found: boolean;
    password: string;
    checked: number;
}

export interface PasswordWasm {
    Hash: {
        compute_hash(algo: string, text: string): string;
    };
    BruteForce: {
        brute_force_batch(
            targetHashHex: string,
            algorithm: string,
            charsetStr: string,
            startIdx: bigint,
            batchSize: number
        ): { found: boolean; password: string; checked: number };
    };
}

const DICT_PROGRESS_EVERY = 250;

export async function runCrackJob(
    job: CrackJob,
    ctx: WorkerHandlerContext,
    wasm: PasswordWasm
): Promise<CrackResult> {
    const target = job.targetHex.trim().toLowerCase();
    if (!/^[0-9a-f]+$/.test(target)) {
        throw new Error("Hash must be a valid hexadecimal string.");
    }

    if (job.kind === "dictionary") {
        const words = job.words.split("\n").map((w) => w.trim()).filter(Boolean);
        const total = words.length;
        for (let i = 0; i < total; i++) {
            if (i % DICT_PROGRESS_EVERY === 0) {
                ctx.throwIfAborted();
                ctx.reportProgress(total === 0 ? 1 : i / total, words[i], "dictionary");
            }
            const hash = wasm.Hash.compute_hash(job.algorithm, words[i]).toLowerCase();
            if (hash === target) {
                ctx.reportProgress(1, words[i], "dictionary");
                return { found: true, password: words[i], checked: i + 1 };
            }
        }
        ctx.reportProgress(1, "Not found.", "dictionary");
        return { found: false, password: "", checked: total };
    }

    const batchSize = Math.max(1, job.batchSize);
    let checked = 0;
    let idx = job.startIdx;
    while (idx < job.limit) {
        ctx.throwIfAborted();
        const size = Math.min(batchSize, job.limit - idx);
        const res = wasm.BruteForce.brute_force_batch(target, job.algorithm, job.charset, BigInt(idx), size);
        checked += res.checked;
        if (res.found) {
            ctx.reportProgress(1, res.password, "bruteforce");
            return { found: true, password: res.password, checked };
        }
        idx += size;
        const span = Math.max(1, job.limit - job.startIdx);
        ctx.reportProgress(Math.min(0.99, (idx - job.startIdx) / span), `checked ${checked}`, "bruteforce");
    }
    ctx.reportProgress(1, "Not found.", "bruteforce");
    return { found: false, password: "", checked };
}

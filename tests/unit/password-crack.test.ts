import { describe, expect, it } from "vitest";
import { runCrackJob, type PasswordWasm } from "@/lib/password/crack";
import type { WorkerHandlerContext } from "@/lib/workers/tool-worker-handler";

function ctx(): WorkerHandlerContext {
    const controller = new AbortController();
    return {
        signal: controller.signal,
        throwIfAborted: () => {
            if (controller.signal.aborted) throw new Error("aborted");
        },
        reportProgress: () => undefined,
    };
}

function fakeWasm(passwords: Record<string, string>): PasswordWasm {
    const hashToPassword = new Map(Object.entries(passwords).map(([password, hash]) => [hash, password]));
    return {
        Hash: {
            compute_hash(_algo, text) {
                return passwords[text] ?? "00";
            },
        },
        BruteForce: {
            brute_force_batch(targetHashHex, _algorithm, charsetStr, startIdx, batchSize) {
                const charset = [...charsetStr];
                for (let i = 0; i < batchSize; i++) {
                    const idx = Number(startIdx) + i;
                    const attempt = charset[idx] ?? "";
                    if (hashToPassword.get(targetHashHex) === attempt) {
                        return { found: true, password: attempt, checked: i + 1 };
                    }
                }
                return { found: false, password: "", checked: batchSize };
            },
        },
    };
}

describe("runCrackJob", () => {
    it("finds a dictionary match", async () => {
        const wasm = fakeWasm({ secret: "abc123" });
        const result = await runCrackJob(
            { kind: "dictionary", algorithm: "MD5", targetHex: "abc123", words: "alpha\nsecret\nomega" },
            ctx(),
            wasm
        );
        expect(result).toEqual({ found: true, password: "secret", checked: 2 });
    });

    it("reports a miss when the hash is not in the list", async () => {
        const wasm = fakeWasm({ secret: "abc123" });
        const result = await runCrackJob(
            { kind: "dictionary", algorithm: "MD5", targetHex: "ffff", words: "alpha\nsecret" },
            ctx(),
            wasm
        );
        expect(result.found).toBe(false);
        expect(result.checked).toBe(2);
    });

    it("rejects a non-hex target", async () => {
        await expect(
            runCrackJob({ kind: "dictionary", algorithm: "MD5", targetHex: "zz", words: "a" }, ctx(), fakeWasm({}))
        ).rejects.toThrow(/hexadecimal/i);
    });
});

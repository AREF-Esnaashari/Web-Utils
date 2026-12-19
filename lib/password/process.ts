import { ToolWorker, type RunOptions } from "@/lib/workers/tool-worker";
import { runCrackJob, type CrackJob, type CrackResult } from "./crack";
import { getWasmModule } from "@/lib/wasm-loader";

function createPasswordWorker(): Worker {
    return new Worker(new URL("./password.worker.ts", import.meta.url), { type: "module" });
}

async function crackOnMain(job: CrackJob, ctx: Parameters<typeof runCrackJob>[1]): Promise<CrackResult> {
    const wasm = await getWasmModule();
    return runCrackJob(job, ctx, wasm);
}

let client: ToolWorker<CrackJob, CrackResult> | null = null;

function getClient(): ToolWorker<CrackJob, CrackResult> {
    client ??= new ToolWorker({
        createWorker: createPasswordWorker,
        fallback: crackOnMain,
    });
    return client;
}

export function runPasswordCrack(job: CrackJob, options?: RunOptions): Promise<CrackResult> {
    return getClient().run(job, options);
}

export function disposePasswordWorker(): void {
    client?.terminate();
    client = null;
}

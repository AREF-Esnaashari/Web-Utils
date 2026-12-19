import { ToolWorker, type RunOptions } from "@/lib/workers/tool-worker";
import { applyImageJob, type ImageJob, type ImageJobResult } from "./ops";

function createImageWorker(): Worker {
    return new Worker(new URL("./image.worker.ts", import.meta.url), { type: "module" });
}

let client: ToolWorker<ImageJob, ImageJobResult> | null = null;

function getClient(): ToolWorker<ImageJob, ImageJobResult> {
    client ??= new ToolWorker({
        createWorker: createImageWorker,
        fallback: applyImageJob,
    });
    return client;
}

export function processImage(job: ImageJob, options?: RunOptions): Promise<ImageJobResult> {
    const transfer = job.pixels.byteLength > 0 ? [job.pixels] : undefined;
    return getClient().run(job, { ...options, transfer });
}

export function disposeImageWorker(): void {
    client?.terminate();
    client = null;
}

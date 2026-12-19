import { ToolWorker, type RunOptions } from "@/lib/workers/tool-worker";
import { encodePcmToMp3Job, type Mp3EncodeJob, type Mp3EncodeResult } from "@/lib/video-to-mp3";

function createMp3Worker(): Worker {
    return new Worker(new URL("./mp3.worker.ts", import.meta.url), { type: "module" });
}

let client: ToolWorker<Mp3EncodeJob, Mp3EncodeResult> | null = null;

function getClient(): ToolWorker<Mp3EncodeJob, Mp3EncodeResult> {
    client ??= new ToolWorker({
        createWorker: createMp3Worker,
        fallback: encodePcmToMp3Job,
    });
    return client;
}

export function encodePcmToMp3(job: Mp3EncodeJob, options?: RunOptions): Promise<Mp3EncodeResult> {
    const transfer: Transferable[] = [];
    if (job.leftBuffer.byteLength > 0) transfer.push(job.leftBuffer);
    if (job.rightBuffer && job.rightBuffer.byteLength > 0) transfer.push(job.rightBuffer);
    return getClient().run(job, { ...options, transfer });
}

export function disposeMp3Worker(): void {
    client?.terminate();
    client = null;
}

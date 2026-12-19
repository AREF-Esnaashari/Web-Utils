import { afterEach, describe, expect, it, vi } from "vitest";
import {
    clampProgress,
    collectTransferables,
    registerWorkerHandler,
    runOnMainThread,
    ToolWorker,
    WorkerCancelledError,
    WorkerUnavailableError,
    type WorkerScope,
} from "@/lib/workers/tool-worker";

function createLoopbackWorker<P, R>(
    handler: Parameters<typeof registerWorkerHandler<P, R>>[0]
): () => Worker {
    return () => {
        const workerScope: WorkerScope<P, R> = {
            onmessage: null,
            postMessage(message) {
                queueMicrotask(() => {
                    host.onmessage?.({ data: message } as MessageEvent);
                });
            },
        };
        registerWorkerHandler(handler, { scope: workerScope, progressThrottleMs: 0 });

        const host = {
            onmessage: null as ((event: MessageEvent) => void) | null,
            onerror: null as ((event: ErrorEvent) => void) | null,
            onmessageerror: null as (() => void) | null,
            postMessage(message: unknown) {
                queueMicrotask(() => {
                    workerScope.onmessage?.({ data: message } as MessageEvent);
                });
            },
            terminate() {
                this.terminated = true;
            },
            terminated: false,
        };
        return host as unknown as Worker;
    };
}

describe("clampProgress", () => {
    it("clamps to [0, 1] and treats non-finite as 0", () => {
        expect(clampProgress(-1)).toBe(0);
        expect(clampProgress(2)).toBe(1);
        expect(clampProgress(0.4)).toBe(0.4);
        expect(clampProgress(Number.NaN)).toBe(0);
    });
});

describe("collectTransferables", () => {
    it("collects ArrayBuffers and TypedArray buffers without duplicates", () => {
        const a = new ArrayBuffer(8);
        const view = new Uint8Array(a);
        const extra = new Uint8Array([1, 2, 3]);
        const found = collectTransferables({ a: view, extra, nested: [a] });
        expect(found).toHaveLength(2);
        expect(found).toEqual(expect.arrayContaining([a, extra.buffer]));
    });
});

describe("runOnMainThread", () => {
    it("runs the handler, reports progress, and honours AbortSignal", async () => {
        const onProgress = vi.fn();
        const result = await runOnMainThread(
            async (payload: number, ctx) => {
                ctx.reportProgress(0, "start", "run");
                ctx.reportProgress(1, "done", "run");
                return payload * 2;
            },
            21,
            { onProgress }
        );
        expect(result).toBe(42);
        expect(onProgress).toHaveBeenCalled();

        const controller = new AbortController();
        controller.abort();
        await expect(
            runOnMainThread(async () => 1, undefined, { signal: controller.signal })
        ).rejects.toBeInstanceOf(WorkerCancelledError);
    });
});

describe("ToolWorker", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("returns a result and progress from the worker", async () => {
        const worker = new ToolWorker<number, number>({
            createWorker: createLoopbackWorker<number, number>(async (n, ctx) => {
                ctx.reportProgress(0.5, "halfway", "run");
                return n + 1;
            }),
        });
        const onProgress = vi.fn();
        await expect(worker.run(3, { onProgress })).resolves.toBe(4);
        expect(onProgress).toHaveBeenCalledWith(expect.objectContaining({ progress: 0.5, message: "halfway" }));
        worker.terminate();
    });

    it("cancels an in-flight job", async () => {
        const worker = new ToolWorker<void, string>({
            createWorker: createLoopbackWorker(async (_payload, ctx) => {
                await new Promise((resolve) => setTimeout(resolve, 50));
                ctx.throwIfAborted();
                return "done";
            }),
        });
        const controller = new AbortController();
        const pending = worker.run(undefined, { signal: controller.signal });
        controller.abort();
        await expect(pending).rejects.toBeInstanceOf(WorkerCancelledError);
        worker.terminate();
    });

    it("falls back to the main thread when workers are unavailable", async () => {
        vi.stubGlobal("Worker", undefined);
        const worker = new ToolWorker<number, number>({
            createWorker: () => {
                throw new Error("should not start");
            },
            fallback: async (n) => n * 3,
        });
        await expect(worker.run(5)).resolves.toBe(15);
        worker.terminate();
    });

    it("throws when workers are unavailable and there is no fallback", async () => {
        vi.stubGlobal("Worker", undefined);
        const worker = new ToolWorker<number, number>({
            createWorker: () => {
                throw new Error("should not start");
            },
        });
        await expect(worker.run(1)).rejects.toBeInstanceOf(WorkerUnavailableError);
        worker.terminate();
    });
});

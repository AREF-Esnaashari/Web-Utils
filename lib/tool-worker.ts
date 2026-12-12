import {
    clampProgress,
    collectTransferables,
    WorkerCancelledError,
    WorkerExecutionError,
    WorkerUnavailableError,
    type WorkerInboundMessage,
    type WorkerOutboundMessage,
    type WorkerProgressInfo,
    type WorkerSerializedError,
} from "./tool-worker-protocol";
import type { WorkerHandlerContext, WorkerTaskHandler } from "./tool-worker-handler";

export * from "./tool-worker-protocol";
export * from "./tool-worker-handler";

export function workersSupported(): boolean {
    return typeof Worker !== "undefined";
}

export function offscreenCanvasSupported(): boolean {
    return typeof OffscreenCanvas !== "undefined";
}

export interface RunOptions {
    signal?: AbortSignal;
    onProgress?: (info: WorkerProgressInfo) => void;
    transfer?: Transferable[];
}

export interface ToolWorkerOptions<TPayload, TResult> {
    createWorker: () => Worker;
    fallback?: WorkerTaskHandler<TPayload, TResult>;
}

function nextId(): string {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function runOnMainThread<TPayload, TResult>(
    handler: WorkerTaskHandler<TPayload, TResult>,
    payload: TPayload,
    options: RunOptions = {}
): Promise<TResult> {
    const controller = new AbortController();
    const onAbort = () => controller.abort();
    options.signal?.addEventListener("abort", onAbort);
    if (options.signal?.aborted) {
        options.signal.removeEventListener("abort", onAbort);
        throw new WorkerCancelledError();
    }

    let lastEmit = 0;
    const ctx: WorkerHandlerContext = {
        signal: controller.signal,
        throwIfAborted: () => {
            if (controller.signal.aborted) throw new WorkerCancelledError();
        },
        reportProgress: (progress, message, stage) => {
            if (controller.signal.aborted) return;
            const clamped = clampProgress(progress);
            const now = Date.now();
            if (clamped > 0 && clamped < 1 && now - lastEmit < 40) return;
            lastEmit = now;
            options.onProgress?.({ progress: clamped, message, stage });
        },
    };

    try {
        const result = await handler(payload, ctx);
        if (controller.signal.aborted) throw new WorkerCancelledError();
        return result;
    } catch (err) {
        if (controller.signal.aborted || err instanceof WorkerCancelledError) {
            throw err instanceof WorkerCancelledError ? err : new WorkerCancelledError();
        }
        throw err;
    } finally {
        options.signal?.removeEventListener("abort", onAbort);
    }
}

interface Pending<TResult> {
    resolve: (value: TResult) => void;
    reject: (error: Error) => void;
    onProgress?: (info: WorkerProgressInfo) => void;
}

/**
 * One reusable Dedicated Worker with typed run/progress/cancel/error messages,
 * transferable payloads, AbortSignal cancellation, and an optional main-thread fallback.
 */
export class ToolWorker<TPayload, TResult> {
    private worker: Worker | null = null;
    private readonly pending = new Map<string, Pending<TResult>>();
    private terminated = false;

    constructor(private readonly options: ToolWorkerOptions<TPayload, TResult>) {}

    async run(payload: TPayload, options: RunOptions = {}): Promise<TResult> {
        if (this.terminated) {
            throw new WorkerExecutionError("This worker has been terminated.", "WORKER_TERMINATED", false);
        }
        if (options.signal?.aborted) {
            throw new WorkerCancelledError();
        }

        try {
            return await this.runOnWorker(payload, options);
        } catch (err) {
            if (err instanceof WorkerUnavailableError) {
                return this.runFallback(
                    payload,
                    options,
                    workersSupported() ? err.message : "Web Workers are not supported in this environment."
                );
            }
            throw err;
        }
    }

    terminate(): void {
        this.terminated = true;
        this.failAll(new WorkerCancelledError("Worker was terminated."));
        this.killWorker();
    }

    private async runFallback(
        payload: TPayload,
        options: RunOptions,
        reason: string
    ): Promise<TResult> {
        if (!this.options.fallback) {
            throw new WorkerUnavailableError(reason);
        }
        return runOnMainThread(this.options.fallback, payload, options);
    }

    private async runOnWorker(payload: TPayload, options: RunOptions): Promise<TResult> {
        const worker = this.ensureWorker();
        const id = nextId();

        return new Promise<TResult>((resolve, reject) => {
            const pending: Pending<TResult> = {
                resolve,
                reject,
                onProgress: options.onProgress,
            };
            this.pending.set(id, pending);

            const onAbort = () => {
                try {
                    worker.postMessage({ id, kind: "cancel" } satisfies WorkerInboundMessage);
                } catch {
                    // Worker already gone.
                }
                this.pending.delete(id);
                options.signal?.removeEventListener("abort", onAbort);
                reject(new WorkerCancelledError());
            };
            options.signal?.addEventListener("abort", onAbort);

            const originalResolve = pending.resolve;
            const originalReject = pending.reject;
            pending.resolve = (value) => {
                options.signal?.removeEventListener("abort", onAbort);
                originalResolve(value);
            };
            pending.reject = (error) => {
                options.signal?.removeEventListener("abort", onAbort);
                originalReject(error);
            };

            try {
                const message: WorkerInboundMessage<TPayload> = { id, kind: "run", payload };
                const transfer = options.transfer ?? collectTransferables(payload);
                worker.postMessage(message, transfer);
            } catch (err) {
                this.pending.delete(id);
                options.signal?.removeEventListener("abort", onAbort);
                this.killWorker();
                reject(
                    new WorkerUnavailableError(
                        err instanceof Error ? err.message : "Failed to post a message to the worker."
                    )
                );
            }
        });
    }

    private ensureWorker(): Worker {
        if (this.worker) return this.worker;
        let worker: Worker;
        try {
            worker = this.options.createWorker();
        } catch (err) {
            throw new WorkerUnavailableError(
                err instanceof Error ? err.message : "Failed to start a background worker."
            );
        }

        worker.onmessage = (event: MessageEvent<WorkerOutboundMessage<TResult>>) => {
            this.handleMessage(event.data);
        };
        worker.onerror = (event) => {
            const message = event.message || "Worker crashed.";
            this.failAll(new WorkerExecutionError(message, "WORKER_CRASH", false));
            this.killWorker();
        };
        worker.onmessageerror = () => {
            this.failAll(new WorkerExecutionError("Worker received an unreadable message.", "WORKER_MESSAGE_ERROR", true));
            this.killWorker();
        };

        this.worker = worker;
        return worker;
    }

    private handleMessage(msg: WorkerOutboundMessage<TResult> | null | undefined): void {
        if (!msg || typeof msg !== "object" || !("id" in msg) || !("kind" in msg)) return;
        const pending = this.pending.get(msg.id);
        if (!pending) return;

        if (msg.kind === "progress") {
            pending.onProgress?.({
                progress: clampProgress(msg.progress),
                message: msg.message,
                stage: msg.stage,
            });
            return;
        }

        this.pending.delete(msg.id);
        if (msg.kind === "result") {
            pending.resolve(msg.result);
            return;
        }
        if (msg.kind === "error") {
            pending.reject(errorFromSerialized(msg.error));
        }
    }

    private failAll(error: Error): void {
        const entries = [...this.pending.values()];
        this.pending.clear();
        for (const pending of entries) pending.reject(error);
    }

    private killWorker(): void {
        if (!this.worker) return;
        try {
            this.worker.terminate();
        } catch {
            // Ignore terminate races.
        }
        this.worker = null;
    }
}

function errorFromSerialized(error: WorkerSerializedError): Error {
    if (error.code === "WORKER_CANCELLED") {
        return new WorkerCancelledError(error.message);
    }
    return new WorkerExecutionError(error.message, error.code, error.recoverable ?? true);
}

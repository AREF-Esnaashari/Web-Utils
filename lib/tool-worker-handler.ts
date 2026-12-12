import {
    clampProgress,
    collectTransferables,
    WorkerCancelledError,
    type WorkerInboundMessage,
    type WorkerOutboundMessage,
} from "./tool-worker-protocol";

export interface WorkerHandlerContext {
    signal: AbortSignal;
    reportProgress: (progress: number, message?: string, stage?: string) => void;
    throwIfAborted: () => void;
}

export type WorkerTaskHandler<TPayload, TResult> = (
    payload: TPayload,
    ctx: WorkerHandlerContext
) => Promise<TResult> | TResult;

export interface WorkerScope<TPayload = unknown, TResult = unknown> {
    onmessage: ((event: MessageEvent<WorkerInboundMessage<TPayload>>) => void) | null;
    postMessage: (message: WorkerOutboundMessage<TResult>, transfer?: Transferable[]) => void;
}

export interface CreateWorkerHandlerOptions<TPayload = unknown, TResult = unknown> {
    /** Minimum ms between intermediate progress messages (0 and 1 are always sent). */
    progressThrottleMs?: number;
    /** Injected in tests; defaults to the worker global scope. */
    scope?: WorkerScope<TPayload, TResult>;
}

/**
 * Registers a typed message handler inside a Dedicated Web Worker global scope.
 * Handles cancellation via AbortController, throttles progress updates, and
 * automatically transfers ArrayBuffers in result payloads.
 */
export function registerWorkerHandler<TPayload, TResult>(
    handler: WorkerTaskHandler<TPayload, TResult>,
    options: CreateWorkerHandlerOptions<TPayload, TResult> = {}
): void {
    const scope = (options.scope ?? (globalThis as unknown as WorkerScope<TPayload, TResult>));

    const throttleMs = options.progressThrottleMs ?? 40;
    const controllers = new Map<string, AbortController>();

    scope.onmessage = async (event: MessageEvent<WorkerInboundMessage<TPayload>>) => {
        const msg = event.data;
        if (!msg || typeof msg !== "object") return;

        if (msg.kind === "cancel") {
            const controller = controllers.get(msg.id);
            controller?.abort();
            return;
        }

        if (msg.kind !== "run") return;

        const controller = new AbortController();
        controllers.set(msg.id, controller);
        let lastProgressAt = 0;

        const reportProgress = (progress: number, message?: string, stage?: string) => {
            if (controller.signal.aborted) return;
            const clamped = clampProgress(progress);
            const now = Date.now();
            if (clamped > 0 && clamped < 1 && now - lastProgressAt < throttleMs) {
                return;
            }
            lastProgressAt = now;
            scope.postMessage({
                id: msg.id,
                kind: "progress",
                progress: clamped,
                message,
                stage,
            });
        };

        const throwIfAborted = () => {
            if (controller.signal.aborted) {
                throw new WorkerCancelledError();
            }
        };

        try {
            const result = await handler(msg.payload, {
                signal: controller.signal,
                reportProgress,
                throwIfAborted,
            });

            if (controller.signal.aborted) {
                scope.postMessage({
                    id: msg.id,
                    kind: "error",
                    error: { message: "Operation was cancelled.", code: "WORKER_CANCELLED", recoverable: true },
                });
                return;
            }

            const transfer = collectTransferables(result);
            scope.postMessage({ id: msg.id, kind: "result", result }, transfer);
        } catch (err) {
            if (controller.signal.aborted || err instanceof WorkerCancelledError) {
                scope.postMessage({
                    id: msg.id,
                    kind: "error",
                    error: { message: "Operation was cancelled.", code: "WORKER_CANCELLED", recoverable: true },
                });
            } else {
                const message = err instanceof Error ? err.message : "Worker execution failed.";
                const code =
                    err && typeof err === "object" && "code" in err && typeof err.code === "string"
                        ? err.code
                        : "WORKER_EXECUTION_ERROR";
                scope.postMessage({
                    id: msg.id,
                    kind: "error",
                    error: { message, code, recoverable: true },
                });
            }
        } finally {
            controllers.delete(msg.id);
        }
    };
}

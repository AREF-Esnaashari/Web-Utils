/**
 * Typed Web Worker messaging protocol, error types, and transferable buffer helpers.
 */

export interface WorkerProgressInfo {
    /** Normalized progress in [0, 1]. */
    progress: number;
    /** Optional human-readable status message. */
    message?: string;
    /** Optional stage identifier (e.g. "loading", "processing", "encoding"). */
    stage?: string;
}

export interface WorkerRequestMessage<TPayload = unknown> {
    id: string;
    kind: "run";
    payload: TPayload;
}

export interface WorkerCancelMessage {
    id: string;
    kind: "cancel";
}

export type WorkerInboundMessage<TPayload = unknown> =
    | WorkerRequestMessage<TPayload>
    | WorkerCancelMessage;

export interface WorkerProgressMessage extends WorkerProgressInfo {
    id: string;
    kind: "progress";
}

export interface WorkerResultMessage<TResult = unknown> {
    id: string;
    kind: "result";
    result: TResult;
}

export interface WorkerSerializedError {
    message: string;
    code?: string;
    recoverable?: boolean;
}

export interface WorkerErrorMessage {
    id: string;
    kind: "error";
    error: WorkerSerializedError;
}

export type WorkerOutboundMessage<TResult = unknown> =
    | WorkerProgressMessage
    | WorkerResultMessage<TResult>
    | WorkerErrorMessage;

export class WorkerCancelledError extends Error {
    readonly code = "WORKER_CANCELLED";

    constructor(message = "Operation was cancelled.") {
        super(message);
        this.name = "WorkerCancelledError";
    }
}

export class WorkerUnavailableError extends Error {
    readonly code = "WORKER_UNAVAILABLE";

    constructor(message = "Web Workers are not supported in this environment.") {
        super(message);
        this.name = "WorkerUnavailableError";
    }
}

export class WorkerExecutionError extends Error {
    readonly code: string;
    readonly recoverable: boolean;

    constructor(message: string, code = "WORKER_EXECUTION_ERROR", recoverable = true) {
        super(message);
        this.name = "WorkerExecutionError";
        this.code = code;
        this.recoverable = recoverable;
    }
}

/**
 * Recursively collects transferable ArrayBuffers (including underlying buffers of
 * TypedArrays and ImageData-like objects) for zero-copy postMessage transfer.
 */
export function collectTransferables(value: unknown, seen = new Set<object>()): Transferable[] {
    const buffers = new Set<ArrayBuffer>();

    function visit(node: unknown): void {
        if (node === null || typeof node !== "object") return;
        if (seen.has(node)) return;
        seen.add(node);

        if (node instanceof ArrayBuffer) {
            buffers.add(node);
            return;
        }
        if (ArrayBuffer.isView(node)) {
            if (node.buffer instanceof ArrayBuffer) {
                buffers.add(node.buffer);
            }
            return;
        }
        if (Array.isArray(node)) {
            for (let i = 0; i < node.length; i++) {
                visit(node[i]);
            }
            return;
        }
        for (const key of Object.keys(node)) {
            visit((node as Record<string, unknown>)[key]);
        }
    }

    visit(value);
    return Array.from(buffers);
}

export function clampProgress(value: number): number {
    if (!Number.isFinite(value)) return 0;
    return Math.min(1, Math.max(0, value));
}

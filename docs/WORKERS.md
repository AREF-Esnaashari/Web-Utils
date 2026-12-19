# Web Workers 🧵

CPU-heavy tool work runs in a Dedicated Worker when the browser supports it, and on the main thread otherwise. User files never leave the tab.

## Protocol

Messages are defined in `lib/workers/tool-worker-protocol.ts`.

| Direction | `kind` | Purpose |
| :--- | :--- | :--- |
| Main → worker | `run` | Start a job (`id`, `payload`) |
| Main → worker | `cancel` | Abort the job with that `id` |
| Worker → main | `progress` | Throttled `progress` in `[0, 1]`, optional `message` / `stage` |
| Worker → main | `result` | Finished payload (ArrayBuffers transferred) |
| Worker → main | `error` | `{ message, code, recoverable }` |

`collectTransferables()` walks the payload and moves `ArrayBuffer`s (including TypedArray buffers) with `postMessage`, so large images are not copied.

## Client

```ts
import { ToolWorker, workersSupported } from "@/lib/workers/tool-worker";

const worker = new ToolWorker({
    createWorker: () => new Worker(new URL("./my.worker.ts", import.meta.url), { type: "module" }),
    fallback: myHandler, // same function the worker registers
});

const result = await worker.run(payload, {
    signal,            // AbortSignal → cancel message
    onProgress,        // coalesced in the handler (~40 ms)
    transfer,          // extra transferables; default is collectTransferables(payload)
});
worker.terminate();    // abort in-flight jobs and kill the worker
```

If `Worker` is missing, `createWorker` throws, or `postMessage` fails, the client runs `fallback` on the main thread. If there is no fallback it throws `WorkerUnavailableError`.

## Adding a worker

1. Put the algorithm in `lib/<tool>/` as a DOM-free function `(payload, ctx) => result`. `ctx.throwIfAborted()` and `ctx.reportProgress()` keep cancellation and UI updates honest.
2. Create `lib/<tool>/<name>.worker.ts` that calls `registerWorkerHandler(handler)`.
3. Wrap it with `ToolWorker` in `lib/<tool>/process.ts`, passing the same handler as `fallback`.
4. Unit-test the algorithm and the worker protocol (`tests/unit/workers.test.ts`).
5. Dispose the worker on tool unmount.

Reference implementations: image export (`lib/image/`, `lib/image/image.worker.ts`) and the password cracker (`lib/password/`, `lib/password/password.worker.ts`).

## Browser support

| API | Used for | Fallback |
| :--- | :--- | :--- |
| Dedicated Worker | Image ops, password cracking | Same handler on the main thread |
| `OffscreenCanvas.convertToBlob` | Encode PNG/JPEG in the image worker | Return pixels; `canvas.toBlob` on the window |
| `AbortSignal` | Cancel | Always available in supported browsers |
| `MediaRecorder` + `captureStream` | Video editor export | Disabled control + explanation (cannot move to a worker) |
| `VideoEncoder` / WebCodecs | Code-typing MP4 export | Error naming the unsupported config |

Do not adopt OffscreenCanvas or WebCodecs for the video editor: decode and `HTMLVideoElement` stay on the window thread.

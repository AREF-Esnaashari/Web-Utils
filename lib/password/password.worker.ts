import { registerWorkerHandler } from "@/lib/workers/tool-worker-handler";
import { runCrackJob, type CrackJob, type CrackResult } from "@/lib/password/crack";
import { getWasmModule } from "@/lib/wasm-loader";

registerWorkerHandler<CrackJob, CrackResult>(async (job, ctx) => {
    const wasm = await getWasmModule();
    return runCrackJob(job, ctx, wasm);
});

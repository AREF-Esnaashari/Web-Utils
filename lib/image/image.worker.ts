import { registerWorkerHandler } from "@/lib/workers/tool-worker-handler";
import { applyImageJob, type ImageJob, type ImageJobResult } from "@/lib/image/ops";

registerWorkerHandler<ImageJob, ImageJobResult>(applyImageJob);

import { registerWorkerHandler } from "@/lib/workers/tool-worker-handler";
import { encodePcmToMp3Job, type Mp3EncodeJob, type Mp3EncodeResult } from "@/lib/video-to-mp3";

registerWorkerHandler<Mp3EncodeJob, Mp3EncodeResult>(encodePcmToMp3Job);

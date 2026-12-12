import { AiImageCheckerPage } from "@/components/ai-image-checker/ai-image-checker-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";

export default function Page() {
    return <ToolPageShell toolSlot={<AiImageCheckerPage />} />;
}

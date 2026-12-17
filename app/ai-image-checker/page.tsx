import { AiImageCheckerPage } from "@/components/ai-image-checker/ai-image-checker-page";
import { ToolPageShell } from "@/components/shared/tool-page-shell";
import { ToolHelp } from "@/components/shared/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<AiImageCheckerPage />}>
            <ToolHelp path="/ai-image-checker" />
        </ToolPageShell>;
}

import { AiImageCheckerPage } from "@/app/ai-image-checker/_components/ai-image-checker-page";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export default function Page() {
    return <ToolPageShell toolSlot={<AiImageCheckerPage />}>
            <ToolHelp path="/ai-image-checker" />
        </ToolPageShell>;
}

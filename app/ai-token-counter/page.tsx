import { AiTokenCounterPage } from "@/components/tools/ai-token-counter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ai-token-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AiTokenCounterPage />}>
            <ToolHelp path="/ai-token-counter" />
        </ToolPageShell>
    );
}

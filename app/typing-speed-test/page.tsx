import { TypingSpeedTestPage } from "@/components/tools/typing-speed-test";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("typing-speed-test");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TypingSpeedTestPage />}>
            <ToolHelp path="/typing-speed-test" />
        </ToolPageShell>
    );
}

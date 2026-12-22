import { WhitespaceVisualizerPage } from "@/components/tools/whitespace-visualizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("whitespace-visualizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WhitespaceVisualizerPage />}>
            <ToolHelp path="/whitespace-visualizer" />
        </ToolPageShell>
    );
}

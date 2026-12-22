import { TextAnalyzerPage } from "@/components/tools/text-analyzer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-analyzer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextAnalyzerPage />}>
            <ToolHelp path="/text-analyzer" />
        </ToolPageShell>
    );
}

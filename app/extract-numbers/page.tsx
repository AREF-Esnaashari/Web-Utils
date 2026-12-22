import { ExtractNumbersPage } from "@/components/tools/extract-numbers";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-numbers");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractNumbersPage />}>
            <ToolHelp path="/extract-numbers" />
        </ToolPageShell>
    );
}

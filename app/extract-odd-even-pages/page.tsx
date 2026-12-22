import { ExtractOddEvenPagesPage } from "@/components/tools/extract-odd-even-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-odd-even-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractOddEvenPagesPage />}>
            <ToolHelp path="/extract-odd-even-pages" />
        </ToolPageShell>
    );
}

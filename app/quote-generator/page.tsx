import { QuoteGeneratorPage } from "@/components/tools/quote-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("quote-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<QuoteGeneratorPage />}>
            <ToolHelp path="/quote-generator" />
        </ToolPageShell>
    );
}

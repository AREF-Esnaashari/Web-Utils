import { QuoteCardMakerPage } from "@/components/tools/quote-card-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("quote-card-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<QuoteCardMakerPage />}>
            <ToolHelp path="/quote-card-maker" />
        </ToolPageShell>
    );
}

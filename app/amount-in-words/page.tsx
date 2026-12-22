import { AmountInWordsPage } from "@/components/tools/amount-in-words";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("amount-in-words");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AmountInWordsPage />}>
            <ToolHelp path="/amount-in-words" />
        </ToolPageShell>
    );
}

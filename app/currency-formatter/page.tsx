import { CurrencyFormatterPage } from "@/components/tools/currency-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("currency-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CurrencyFormatterPage />}>
            <ToolHelp path="/currency-formatter" />
        </ToolPageShell>
    );
}

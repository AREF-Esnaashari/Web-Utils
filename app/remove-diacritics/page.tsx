import { RemoveDiacriticsPage } from "@/components/tools/remove-diacritics";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-diacritics");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemoveDiacriticsPage />}>
            <ToolHelp path="/remove-diacritics" />
        </ToolPageShell>
    );
}

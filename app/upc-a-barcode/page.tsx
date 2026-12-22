import { UpcABarcodePage } from "@/components/tools/upc-a-barcode";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("upc-a-barcode");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UpcABarcodePage />}>
            <ToolHelp path="/upc-a-barcode" />
        </ToolPageShell>
    );
}

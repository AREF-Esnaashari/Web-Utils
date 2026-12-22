import { Ean13BarcodePage } from "@/components/tools/ean-13-barcode";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ean-13-barcode");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Ean13BarcodePage />}>
            <ToolHelp path="/ean-13-barcode" />
        </ToolPageShell>
    );
}

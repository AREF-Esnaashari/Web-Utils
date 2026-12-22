import { LabelSheetPrinterPage } from "@/components/tools/label-sheet-printer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("label-sheet-printer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LabelSheetPrinterPage />}>
            <ToolHelp path="/label-sheet-printer" />
        </ToolPageShell>
    );
}

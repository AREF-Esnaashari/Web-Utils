import { PstToCstPage } from "@/components/tools/pst-to-cst";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pst-to-cst");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PstToCstPage />}>
            <ToolHelp path="/pst-to-cst" />
        </ToolPageShell>
    );
}

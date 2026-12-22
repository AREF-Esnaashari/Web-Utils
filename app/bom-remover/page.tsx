import { BomRemoverPage } from "@/components/tools/bom-remover";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bom-remover");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BomRemoverPage />}>
            <ToolHelp path="/bom-remover" />
        </ToolPageShell>
    );
}

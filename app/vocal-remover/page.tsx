import { VocalRemoverPage } from "@/components/tools/vocal-remover";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vocal-remover");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VocalRemoverPage />}>
            <ToolHelp path="/vocal-remover" />
        </ToolPageShell>
    );
}

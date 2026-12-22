import { UtmRemoverPage } from "@/components/tools/utm-remover";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("utm-remover");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UtmRemoverPage />}>
            <ToolHelp path="/utm-remover" />
        </ToolPageShell>
    );
}

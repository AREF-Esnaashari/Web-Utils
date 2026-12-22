import { OfficeMetadataRemoverPage } from "@/components/tools/office-metadata-remover";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("office-metadata-remover");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<OfficeMetadataRemoverPage />}>
            <ToolHelp path="/office-metadata-remover" />
        </ToolPageShell>
    );
}

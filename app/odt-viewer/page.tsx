import { OdtViewerPage } from "@/components/tools/odt-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("odt-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<OdtViewerPage />}>
            <ToolHelp path="/odt-viewer" />
        </ToolPageShell>
    );
}

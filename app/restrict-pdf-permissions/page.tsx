import { RestrictPdfPermissionsPage } from "@/components/tools/restrict-pdf-permissions";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("restrict-pdf-permissions");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RestrictPdfPermissionsPage />}>
            <ToolHelp path="/restrict-pdf-permissions" />
        </ToolPageShell>
    );
}

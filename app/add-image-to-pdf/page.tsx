import { AddImageToPdfPage } from "@/components/tools/add-image-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-image-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddImageToPdfPage />}>
            <ToolHelp path="/add-image-to-pdf" />
        </ToolPageShell>
    );
}

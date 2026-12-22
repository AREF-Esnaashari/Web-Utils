import { RasterizePdfPage } from "@/components/tools/rasterize-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rasterize-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RasterizePdfPage />}>
            <ToolHelp path="/rasterize-pdf" />
        </ToolPageShell>
    );
}

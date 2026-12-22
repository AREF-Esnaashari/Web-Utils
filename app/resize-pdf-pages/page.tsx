import { ResizePdfPagesPage } from "@/components/tools/resize-pdf-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-pdf-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ResizePdfPagesPage />}>
            <ToolHelp path="/resize-pdf-pages" />
        </ToolPageShell>
    );
}

import { ResizePdfToA4Page } from "@/components/tools/resize-pdf-to-a4";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-pdf-to-a4");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ResizePdfToA4Page />}>
            <ToolHelp path="/resize-pdf-to-a4" />
        </ToolPageShell>
    );
}

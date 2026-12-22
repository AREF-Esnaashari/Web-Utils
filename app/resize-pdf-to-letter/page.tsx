import { ResizePdfToLetterPage } from "@/components/tools/resize-pdf-to-letter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("resize-pdf-to-letter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ResizePdfToLetterPage />}>
            <ToolHelp path="/resize-pdf-to-letter" />
        </ToolPageShell>
    );
}

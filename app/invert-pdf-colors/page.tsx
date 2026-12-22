import { InvertPdfColorsPage } from "@/components/tools/invert-pdf-colors";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("invert-pdf-colors");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InvertPdfColorsPage />}>
            <ToolHelp path="/invert-pdf-colors" />
        </ToolPageShell>
    );
}

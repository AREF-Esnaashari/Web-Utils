import { GrayscalePdfPage } from "@/components/tools/grayscale-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("grayscale-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GrayscalePdfPage />}>
            <ToolHelp path="/grayscale-pdf" />
        </ToolPageShell>
    );
}

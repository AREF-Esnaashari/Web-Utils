import { PdfLetterheadOverlayPage } from "@/components/tools/pdf-letterhead-overlay";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-letterhead-overlay");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfLetterheadOverlayPage />}>
            <ToolHelp path="/pdf-letterhead-overlay" />
        </ToolPageShell>
    );
}

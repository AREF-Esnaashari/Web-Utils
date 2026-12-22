import { PdfPageOrganizerPage } from "@/components/tools/pdf-page-organizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-page-organizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfPageOrganizerPage />}>
            <ToolHelp path="/pdf-page-organizer" />
        </ToolPageShell>
    );
}

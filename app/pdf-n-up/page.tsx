import { PdfNUpPage } from "@/components/tools/pdf-n-up";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-n-up");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfNUpPage />}>
            <ToolHelp path="/pdf-n-up" />
        </ToolPageShell>
    );
}

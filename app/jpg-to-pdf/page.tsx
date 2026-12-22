import { JpgToPdfPage } from "@/components/tools/jpg-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JpgToPdfPage />}>
            <ToolHelp path="/jpg-to-pdf" />
        </ToolPageShell>
    );
}

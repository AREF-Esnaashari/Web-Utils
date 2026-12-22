import { TextToPdfPage } from "@/components/tools/text-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("text-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TextToPdfPage />}>
            <ToolHelp path="/text-to-pdf" />
        </ToolPageShell>
    );
}

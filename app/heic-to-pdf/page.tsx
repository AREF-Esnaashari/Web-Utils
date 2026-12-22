import { HeicToPdfPage } from "@/components/tools/heic-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HeicToPdfPage />}>
            <ToolHelp path="/heic-to-pdf" />
        </ToolPageShell>
    );
}

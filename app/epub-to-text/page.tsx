import { EpubToTextPage } from "@/components/tools/epub-to-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("epub-to-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EpubToTextPage />}>
            <ToolHelp path="/epub-to-text" />
        </ToolPageShell>
    );
}

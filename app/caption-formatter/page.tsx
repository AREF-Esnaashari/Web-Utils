import { CaptionFormatterPage } from "@/components/tools/caption-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("caption-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CaptionFormatterPage />}>
            <ToolHelp path="/caption-formatter" />
        </ToolPageShell>
    );
}

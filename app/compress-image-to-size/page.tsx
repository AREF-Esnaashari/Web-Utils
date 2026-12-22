import { CompressImageToSizePage } from "@/components/tools/compress-image-to-size";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-image-to-size");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CompressImageToSizePage />}>
            <ToolHelp path="/compress-image-to-size" />
        </ToolPageShell>
    );
}

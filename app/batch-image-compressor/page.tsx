import { BatchImageCompressorPage } from "@/components/tools/batch-image-compressor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-compressor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BatchImageCompressorPage />}>
            <ToolHelp path="/batch-image-compressor" />
        </ToolPageShell>
    );
}

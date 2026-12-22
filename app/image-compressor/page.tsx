import { ImageCompressorPage } from "@/components/tools/image-compressor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-compressor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageCompressorPage />}>
            <ToolHelp path="/image-compressor" />
        </ToolPageShell>
    );
}

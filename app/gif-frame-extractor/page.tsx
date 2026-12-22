import { GifFrameExtractorPage } from "@/components/tools/gif-frame-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-frame-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GifFrameExtractorPage />}>
            <ToolHelp path="/gif-frame-extractor" />
        </ToolPageShell>
    );
}

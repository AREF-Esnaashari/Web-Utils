import { GifResizerOptimizerPage } from "@/components/tools/gif-resizer-optimizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-resizer-optimizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GifResizerOptimizerPage />}>
            <ToolHelp path="/gif-resizer-optimizer" />
        </ToolPageShell>
    );
}

import { ImageDenoisePage } from "@/components/tools/image-denoise";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-denoise");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageDenoisePage />}>
            <ToolHelp path="/image-denoise" />
        </ToolPageShell>
    );
}

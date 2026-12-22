import { ImageDitheringPage } from "@/components/tools/image-dithering";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-dithering");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageDitheringPage />}>
            <ToolHelp path="/image-dithering" />
        </ToolPageShell>
    );
}

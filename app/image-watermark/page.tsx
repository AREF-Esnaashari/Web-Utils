import { ImageWatermarkPage } from "@/components/tools/image-watermark";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-watermark");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageWatermarkPage />}>
            <ToolHelp path="/image-watermark" />
        </ToolPageShell>
    );
}

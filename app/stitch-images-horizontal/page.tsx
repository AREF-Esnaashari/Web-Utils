import { StitchImagesHorizontalPage } from "@/components/tools/stitch-images-horizontal";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("stitch-images-horizontal");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StitchImagesHorizontalPage />}>
            <ToolHelp path="/stitch-images-horizontal" />
        </ToolPageShell>
    );
}

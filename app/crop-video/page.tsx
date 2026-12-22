import { CropVideoPage } from "@/components/tools/crop-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("crop-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CropVideoPage />}>
            <ToolHelp path="/crop-video" />
        </ToolPageShell>
    );
}

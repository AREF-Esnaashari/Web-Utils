import { ImageCropperPage } from "@/components/tools/image-cropper";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-cropper");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageCropperPage />}>
            <ToolHelp path="/image-cropper" />
        </ToolPageShell>
    );
}

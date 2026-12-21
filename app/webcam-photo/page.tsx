import { WebcamPhotoPage } from "@/components/tools/webcam-photo";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("webcam-photo");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WebcamPhotoPage />}>
            <ToolHelp path="/webcam-photo" />
        </ToolPageShell>
    );
}

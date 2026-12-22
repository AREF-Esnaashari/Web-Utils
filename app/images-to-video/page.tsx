import { ImagesToVideoPage } from "@/components/tools/images-to-video";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("images-to-video");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImagesToVideoPage />}>
            <ToolHelp path="/images-to-video" />
        </ToolPageShell>
    );
}

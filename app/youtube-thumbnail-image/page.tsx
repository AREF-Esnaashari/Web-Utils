import { YoutubeThumbnailImagePage } from "@/components/tools/youtube-thumbnail-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("youtube-thumbnail-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<YoutubeThumbnailImagePage />}>
            <ToolHelp path="/youtube-thumbnail-image" />
        </ToolPageShell>
    );
}

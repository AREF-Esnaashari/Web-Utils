import { YoutubeBannerImagePage } from "@/components/tools/youtube-banner-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("youtube-banner-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<YoutubeBannerImagePage />}>
            <ToolHelp path="/youtube-banner-image" />
        </ToolPageShell>
    );
}

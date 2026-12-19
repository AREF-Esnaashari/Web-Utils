import { YoutubeChaptersFormatterPage } from "@/components/tools/youtube-chapters-formatter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("youtube-chapters-formatter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<YoutubeChaptersFormatterPage />}>
            <ToolHelp path="/youtube-chapters-formatter" />
        </ToolPageShell>
    );
}

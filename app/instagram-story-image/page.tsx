import { InstagramStoryImagePage } from "@/components/tools/instagram-story-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("instagram-story-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InstagramStoryImagePage />}>
            <ToolHelp path="/instagram-story-image" />
        </ToolPageShell>
    );
}

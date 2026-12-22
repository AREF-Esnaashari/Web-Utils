import { InstagramPostImagePage } from "@/components/tools/instagram-post-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("instagram-post-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InstagramPostImagePage />}>
            <ToolHelp path="/instagram-post-image" />
        </ToolPageShell>
    );
}

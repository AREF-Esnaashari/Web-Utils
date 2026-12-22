import { SocialImageResizerPage } from "@/components/tools/social-image-resizer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-image-resizer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SocialImageResizerPage />}>
            <ToolHelp path="/social-image-resizer" />
        </ToolPageShell>
    );
}

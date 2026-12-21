import { SocialImageSizeGuidePage } from "@/components/tools/social-image-size-guide";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-image-size-guide");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SocialImageSizeGuidePage />}>
            <ToolHelp path="/social-image-size-guide" />
        </ToolPageShell>
    );
}

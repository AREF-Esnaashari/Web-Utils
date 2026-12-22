import { LinkedinBannerImagePage } from "@/components/tools/linkedin-banner-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("linkedin-banner-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LinkedinBannerImagePage />}>
            <ToolHelp path="/linkedin-banner-image" />
        </ToolPageShell>
    );
}

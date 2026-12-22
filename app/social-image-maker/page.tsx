import { SocialImageMakerPage } from "@/components/tools/social-image-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("social-image-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SocialImageMakerPage />}>
            <ToolHelp path="/social-image-maker" />
        </ToolPageShell>
    );
}

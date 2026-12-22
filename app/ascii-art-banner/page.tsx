import { AsciiArtBannerPage } from "@/components/tools/ascii-art-banner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ascii-art-banner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AsciiArtBannerPage />}>
            <ToolHelp path="/ascii-art-banner" />
        </ToolPageShell>
    );
}

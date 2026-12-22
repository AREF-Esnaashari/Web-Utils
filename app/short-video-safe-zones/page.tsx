import { ShortVideoSafeZonesPage } from "@/components/tools/short-video-safe-zones";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("short-video-safe-zones");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ShortVideoSafeZonesPage />}>
            <ToolHelp path="/short-video-safe-zones" />
        </ToolPageShell>
    );
}

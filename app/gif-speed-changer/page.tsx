import { GifSpeedChangerPage } from "@/components/tools/gif-speed-changer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-speed-changer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GifSpeedChangerPage />}>
            <ToolHelp path="/gif-speed-changer" />
        </ToolPageShell>
    );
}

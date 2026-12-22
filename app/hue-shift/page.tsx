import { HueShiftPage } from "@/components/tools/hue-shift";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hue-shift");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HueShiftPage />}>
            <ToolHelp path="/hue-shift" />
        </ToolPageShell>
    );
}

import { ColorMixerPage } from "@/components/tools/color-mixer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-mixer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ColorMixerPage />}>
            <ToolHelp path="/color-mixer" />
        </ToolPageShell>
    );
}

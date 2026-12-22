import { ColorGamutCheckerPage } from "@/components/tools/color-gamut-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-gamut-checker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ColorGamutCheckerPage />}>
            <ToolHelp path="/color-gamut-checker" />
        </ToolPageShell>
    );
}

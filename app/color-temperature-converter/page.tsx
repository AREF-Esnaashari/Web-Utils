import { ColorTemperatureConverterPage } from "@/components/tools/color-temperature-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-temperature-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ColorTemperatureConverterPage />}>
            <ToolHelp path="/color-temperature-converter" />
        </ToolPageShell>
    );
}

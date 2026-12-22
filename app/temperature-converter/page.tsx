import { TemperatureConverterPage } from "@/components/tools/temperature-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("temperature-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TemperatureConverterPage />}>
            <ToolHelp path="/temperature-converter" />
        </ToolPageShell>
    );
}

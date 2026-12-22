import { ColorConverterPage } from "@/components/tools/color-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("color-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ColorConverterPage />}>
            <ToolHelp path="/color-converter" />
        </ToolPageShell>
    );
}

import { UnitConverterPage } from "@/components/tools/unit-converter";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("unit-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UnitConverterPage />}>
            <ToolHelp path="/unit-converter" />
        </ToolPageShell>
    );
}

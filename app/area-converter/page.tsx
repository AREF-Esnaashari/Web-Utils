import { AreaConverterPage } from "@/components/tools/area-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("area-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AreaConverterPage />}>
            <ToolHelp path="/area-converter" />
        </ToolPageShell>
    );
}

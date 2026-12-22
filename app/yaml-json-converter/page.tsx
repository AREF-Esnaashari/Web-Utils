import { YamlJsonConverterPage } from "@/components/tools/yaml-json-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("yaml-json-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<YamlJsonConverterPage />}>
            <ToolHelp path="/yaml-json-converter" />
        </ToolPageShell>
    );
}

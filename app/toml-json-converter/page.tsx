import { TomlJsonConverterPage } from "@/components/tools/toml-json-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("toml-json-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TomlJsonConverterPage />}>
            <ToolHelp path="/toml-json-converter" />
        </ToolPageShell>
    );
}

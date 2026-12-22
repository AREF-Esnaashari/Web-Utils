import { PunycodeConverterPage } from "@/components/tools/punycode-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("punycode-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PunycodeConverterPage />}>
            <ToolHelp path="/punycode-converter" />
        </ToolPageShell>
    );
}

import { UnicodeEscapeConverterPage } from "@/components/tools/unicode-escape-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-escape-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UnicodeEscapeConverterPage />}>
            <ToolHelp path="/unicode-escape-converter" />
        </ToolPageShell>
    );
}

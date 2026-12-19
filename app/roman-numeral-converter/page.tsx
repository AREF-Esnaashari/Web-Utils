import { RomanNumeralConverterPage } from "@/components/tools/roman-numeral-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("roman-numeral-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RomanNumeralConverterPage />}>
            <ToolHelp path="/roman-numeral-converter" />
        </ToolPageShell>
    );
}

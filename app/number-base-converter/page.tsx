import { NumberBaseConverterPage } from "@/components/tools/number-base-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("number-base-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NumberBaseConverterPage />}>
            <ToolHelp path="/number-base-converter" />
        </ToolPageShell>
    );
}

import { LengthConverterPage } from "@/components/tools/length-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("length-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LengthConverterPage />}>
            <ToolHelp path="/length-converter" />
        </ToolPageShell>
    );
}

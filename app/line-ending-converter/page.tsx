import { LineEndingConverterPage } from "@/components/tools/line-ending-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("line-ending-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LineEndingConverterPage />}>
            <ToolHelp path="/line-ending-converter" />
        </ToolPageShell>
    );
}

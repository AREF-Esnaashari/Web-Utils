import { TableFormatConverterPage } from "@/components/tools/table-format-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("table-format-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TableFormatConverterPage />}>
            <ToolHelp path="/table-format-converter" />
        </ToolPageShell>
    );
}

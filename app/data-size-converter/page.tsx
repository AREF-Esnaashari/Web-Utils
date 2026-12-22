import { DataSizeConverterPage } from "@/components/tools/data-size-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("data-size-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DataSizeConverterPage />}>
            <ToolHelp path="/data-size-converter" />
        </ToolPageShell>
    );
}

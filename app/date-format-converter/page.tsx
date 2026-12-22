import { DateFormatConverterPage } from "@/components/tools/date-format-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("date-format-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DateFormatConverterPage />}>
            <ToolHelp path="/date-format-converter" />
        </ToolPageShell>
    );
}

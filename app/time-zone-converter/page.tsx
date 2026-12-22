import { TimeZoneConverterPage } from "@/components/tools/time-zone-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("time-zone-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TimeZoneConverterPage />}>
            <ToolHelp path="/time-zone-converter" />
        </ToolPageShell>
    );
}

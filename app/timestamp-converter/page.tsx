import { TimestampConverterPage } from "@/components/tools/timestamp-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("timestamp-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TimestampConverterPage />}>
            <ToolHelp path="/timestamp-converter" />
        </ToolPageShell>
    );
}

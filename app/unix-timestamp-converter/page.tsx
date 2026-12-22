import { UnixTimestampConverterPage } from "@/components/tools/unix-timestamp-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unix-timestamp-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UnixTimestampConverterPage />}>
            <ToolHelp path="/unix-timestamp-converter" />
        </ToolPageShell>
    );
}

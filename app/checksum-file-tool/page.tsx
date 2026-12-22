import { ChecksumFileToolPage } from "@/components/tools/checksum-file-tool";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("checksum-file-tool");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ChecksumFileToolPage />}>
            <ToolHelp path="/checksum-file-tool" />
        </ToolPageShell>
    );
}

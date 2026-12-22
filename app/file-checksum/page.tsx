import { FileChecksumPage } from "@/components/tools/file-checksum";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("file-checksum");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FileChecksumPage />}>
            <ToolHelp path="/file-checksum" />
        </ToolPageShell>
    );
}

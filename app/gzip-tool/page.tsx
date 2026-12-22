import { GzipToolPage } from "@/components/tools/gzip-tool";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gzip-tool");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GzipToolPage />}>
            <ToolHelp path="/gzip-tool" />
        </ToolPageShell>
    );
}

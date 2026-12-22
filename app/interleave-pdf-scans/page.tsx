import { InterleavePdfScansPage } from "@/components/tools/interleave-pdf-scans";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("interleave-pdf-scans");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<InterleavePdfScansPage />}>
            <ToolHelp path="/interleave-pdf-scans" />
        </ToolPageShell>
    );
}

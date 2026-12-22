import { DuplicateFileFinderPage } from "@/components/tools/duplicate-file-finder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duplicate-file-finder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DuplicateFileFinderPage />}>
            <ToolHelp path="/duplicate-file-finder" />
        </ToolPageShell>
    );
}

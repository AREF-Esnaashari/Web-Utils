import { DuplicateWordFinderPage } from "@/components/tools/duplicate-word-finder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duplicate-word-finder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DuplicateWordFinderPage />}>
            <ToolHelp path="/duplicate-word-finder" />
        </ToolPageShell>
    );
}

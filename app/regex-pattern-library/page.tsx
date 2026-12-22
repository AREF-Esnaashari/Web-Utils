import { RegexPatternLibraryPage } from "@/components/tools/regex-pattern-library";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("regex-pattern-library");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RegexPatternLibraryPage />}>
            <ToolHelp path="/regex-pattern-library" />
        </ToolPageShell>
    );
}

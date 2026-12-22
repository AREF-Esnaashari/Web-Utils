import { SemverParserPage } from "@/components/tools/semver-parser";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("semver-parser");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SemverParserPage />}>
            <ToolHelp path="/semver-parser" />
        </ToolPageShell>
    );
}

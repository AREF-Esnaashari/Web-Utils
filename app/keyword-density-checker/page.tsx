import { KeywordDensityCheckerPage } from "@/components/tools/keyword-density-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("keyword-density-checker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<KeywordDensityCheckerPage />}>
            <ToolHelp path="/keyword-density-checker" />
        </ToolPageShell>
    );
}

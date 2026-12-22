import { SemverCalculatorPage } from "@/components/tools/semver-calculator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("semver-calculator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SemverCalculatorPage />}>
            <ToolHelp path="/semver-calculator" />
        </ToolPageShell>
    );
}

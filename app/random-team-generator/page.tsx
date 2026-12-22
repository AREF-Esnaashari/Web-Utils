import { RandomTeamGeneratorPage } from "@/components/tools/random-team-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-team-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomTeamGeneratorPage />}>
            <ToolHelp path="/random-team-generator" />
        </ToolPageShell>
    );
}

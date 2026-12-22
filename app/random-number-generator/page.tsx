import { RandomNumberGeneratorPage } from "@/components/tools/random-number-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-number-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomNumberGeneratorPage />}>
            <ToolHelp path="/random-number-generator" />
        </ToolPageShell>
    );
}

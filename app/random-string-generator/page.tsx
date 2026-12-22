import { RandomStringGeneratorPage } from "@/components/tools/random-string-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-string-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomStringGeneratorPage />}>
            <ToolHelp path="/random-string-generator" />
        </ToolPageShell>
    );
}

import { WordCloudGeneratorPage } from "@/components/tools/word-cloud-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("word-cloud-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WordCloudGeneratorPage />}>
            <ToolHelp path="/word-cloud-generator" />
        </ToolPageShell>
    );
}

import { RandomBytesGeneratorPage } from "@/components/tools/random-bytes-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-bytes-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomBytesGeneratorPage />}>
            <ToolHelp path="/random-bytes-generator" />
        </ToolPageShell>
    );
}

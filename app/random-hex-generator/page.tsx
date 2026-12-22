import { RandomHexGeneratorPage } from "@/components/tools/random-hex-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("random-hex-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RandomHexGeneratorPage />}>
            <ToolHelp path="/random-hex-generator" />
        </ToolPageShell>
    );
}

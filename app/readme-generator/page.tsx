import { ReadmeGeneratorPage } from "@/components/tools/readme-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("readme-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReadmeGeneratorPage />}>
            <ToolHelp path="/readme-generator" />
        </ToolPageShell>
    );
}

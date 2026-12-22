import { ItalicTextGeneratorPage } from "@/components/tools/italic-text-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("italic-text-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ItalicTextGeneratorPage />}>
            <ToolHelp path="/italic-text-generator" />
        </ToolPageShell>
    );
}

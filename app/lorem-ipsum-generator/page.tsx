import { LoremIpsumGeneratorPage } from "@/components/tools/lorem-ipsum-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("lorem-ipsum-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LoremIpsumGeneratorPage />}>
            <ToolHelp path="/lorem-ipsum-generator" />
        </ToolPageShell>
    );
}

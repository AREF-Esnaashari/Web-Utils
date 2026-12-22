import { SimpleBillGeneratorPage } from "@/components/tools/simple-bill-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("simple-bill-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SimpleBillGeneratorPage />}>
            <ToolHelp path="/simple-bill-generator" />
        </ToolPageShell>
    );
}

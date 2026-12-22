import { NeoBrutalismGeneratorPage } from "@/components/tools/neo-brutalism-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("neo-brutalism-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<NeoBrutalismGeneratorPage />}>
            <ToolHelp path="/neo-brutalism-generator" />
        </ToolPageShell>
    );
}

import { SmallCapsGeneratorPage } from "@/components/tools/small-caps-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("small-caps-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SmallCapsGeneratorPage />}>
            <ToolHelp path="/small-caps-generator" />
        </ToolPageShell>
    );
}

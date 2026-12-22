import { SubnetSplitterPage } from "@/components/tools/subnet-splitter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("subnet-splitter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SubnetSplitterPage />}>
            <ToolHelp path="/subnet-splitter" />
        </ToolPageShell>
    );
}

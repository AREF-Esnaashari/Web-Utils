import { AddPrefixSuffixPage } from "@/components/tools/add-prefix-suffix";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-prefix-suffix");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddPrefixSuffixPage />}>
            <ToolHelp path="/add-prefix-suffix" />
        </ToolPageShell>
    );
}

import { PeElfInspectorPage } from "@/components/tools/pe-elf-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pe-elf-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PeElfInspectorPage />}>
            <ToolHelp path="/pe-elf-inspector" />
        </ToolPageShell>
    );
}

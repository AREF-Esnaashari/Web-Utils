import { DecryptFilePage } from "@/components/tools/decrypt-file";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("decrypt-file");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DecryptFilePage />}>
            <ToolHelp path="/decrypt-file" />
        </ToolPageShell>
    );
}

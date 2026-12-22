import { DecryptTextPage } from "@/components/tools/decrypt-text";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("decrypt-text");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DecryptTextPage />}>
            <ToolHelp path="/decrypt-text" />
        </ToolPageShell>
    );
}

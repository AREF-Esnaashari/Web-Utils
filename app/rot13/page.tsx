import { Rot13Page } from "@/components/tools/rot13";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rot13");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<Rot13Page />}>
            <ToolHelp path="/rot13" />
        </ToolPageShell>
    );
}

import { ReverseLinesPage } from "@/components/tools/reverse-lines";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-lines");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReverseLinesPage />}>
            <ToolHelp path="/reverse-lines" />
        </ToolPageShell>
    );
}

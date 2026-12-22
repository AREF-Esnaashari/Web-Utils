import { ShuffleLinesPage } from "@/components/tools/shuffle-lines";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("shuffle-lines");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ShuffleLinesPage />}>
            <ToolHelp path="/shuffle-lines" />
        </ToolPageShell>
    );
}

import { RemoveEmptyLinesPage } from "@/components/tools/remove-empty-lines";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-empty-lines");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemoveEmptyLinesPage />}>
            <ToolHelp path="/remove-empty-lines" />
        </ToolPageShell>
    );
}

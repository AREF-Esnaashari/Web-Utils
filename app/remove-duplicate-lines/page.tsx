import { RemoveDuplicateLinesPage } from "@/components/tools/remove-duplicate-lines";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-duplicate-lines");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemoveDuplicateLinesPage />}>
            <ToolHelp path="/remove-duplicate-lines" />
        </ToolPageShell>
    );
}

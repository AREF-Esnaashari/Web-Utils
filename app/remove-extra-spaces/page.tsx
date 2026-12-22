import { RemoveExtraSpacesPage } from "@/components/tools/remove-extra-spaces";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-extra-spaces");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RemoveExtraSpacesPage />}>
            <ToolHelp path="/remove-extra-spaces" />
        </ToolPageShell>
    );
}

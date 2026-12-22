import { UnicodeCodePointsPage } from "@/components/tools/unicode-code-points";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-code-points");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UnicodeCodePointsPage />}>
            <ToolHelp path="/unicode-code-points" />
        </ToolPageShell>
    );
}

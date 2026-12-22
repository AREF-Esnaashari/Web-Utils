import { EstToUtcPage } from "@/components/tools/est-to-utc";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("est-to-utc");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EstToUtcPage />}>
            <ToolHelp path="/est-to-utc" />
        </ToolPageShell>
    );
}

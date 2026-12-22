import { HashIdentifierPage } from "@/components/tools/hash-identifier";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hash-identifier");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HashIdentifierPage />}>
            <ToolHelp path="/hash-identifier" />
        </ToolPageShell>
    );
}

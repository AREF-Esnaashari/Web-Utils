import { HttpHeadersReferencePage } from "@/components/tools/http-headers-reference";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("http-headers-reference");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HttpHeadersReferencePage />}>
            <ToolHelp path="/http-headers-reference" />
        </ToolPageShell>
    );
}

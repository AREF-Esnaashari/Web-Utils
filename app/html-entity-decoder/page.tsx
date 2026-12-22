import { HtmlEntityDecoderPage } from "@/components/tools/html-entity-decoder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("html-entity-decoder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlEntityDecoderPage />}>
            <ToolHelp path="/html-entity-decoder" />
        </ToolPageShell>
    );
}

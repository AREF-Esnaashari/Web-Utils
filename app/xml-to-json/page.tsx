import { XmlToJsonPage } from "@/components/tools/xml-to-json";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("xml-to-json");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<XmlToJsonPage />}>
            <ToolHelp path="/xml-to-json" />
        </ToolPageShell>
    );
}

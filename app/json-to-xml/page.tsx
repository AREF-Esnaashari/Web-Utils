import { JsonToXmlPage } from "@/components/tools/json-to-xml";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("json-to-xml");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JsonToXmlPage />}>
            <ToolHelp path="/json-to-xml" />
        </ToolPageShell>
    );
}

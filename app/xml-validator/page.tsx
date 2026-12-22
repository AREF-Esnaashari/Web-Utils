import { XmlValidatorPage } from "@/components/tools/xml-validator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("xml-validator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<XmlValidatorPage />}>
            <ToolHelp path="/xml-validator" />
        </ToolPageShell>
    );
}

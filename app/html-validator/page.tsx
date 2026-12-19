import { HtmlValidatorPage } from "@/components/tools/html-validator";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("html-validator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HtmlValidatorPage />}>
            <ToolHelp path="/html-validator" />
        </ToolPageShell>
    );
}

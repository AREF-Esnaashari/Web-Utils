import { VatNumberValidatorPage } from "@/components/tools/vat-number-validator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vat-number-validator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<VatNumberValidatorPage />}>
            <ToolHelp path="/vat-number-validator" />
        </ToolPageShell>
    );
}

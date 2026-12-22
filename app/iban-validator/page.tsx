import { IbanValidatorPage } from "@/components/tools/iban-validator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("iban-validator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<IbanValidatorPage />}>
            <ToolHelp path="/iban-validator" />
        </ToolPageShell>
    );
}

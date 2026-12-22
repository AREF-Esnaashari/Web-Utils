import { LuhnCardValidatorPage } from "@/components/tools/luhn-card-validator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("luhn-card-validator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LuhnCardValidatorPage />}>
            <ToolHelp path="/luhn-card-validator" />
        </ToolPageShell>
    );
}

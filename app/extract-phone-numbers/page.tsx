import { ExtractPhoneNumbersPage } from "@/components/tools/extract-phone-numbers";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-phone-numbers");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractPhoneNumbersPage />}>
            <ToolHelp path="/extract-phone-numbers" />
        </ToolPageShell>
    );
}

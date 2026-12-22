import { PhoneMockupPage } from "@/components/tools/phone-mockup";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("phone-mockup");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PhoneMockupPage />}>
            <ToolHelp path="/phone-mockup" />
        </ToolPageShell>
    );
}

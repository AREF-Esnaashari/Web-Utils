import { BusinessCardMakerPage } from "@/components/tools/business-card-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("business-card-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BusinessCardMakerPage />}>
            <ToolHelp path="/business-card-maker" />
        </ToolPageShell>
    );
}

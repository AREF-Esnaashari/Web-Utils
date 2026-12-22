import { MimeTypeLookupPage } from "@/components/tools/mime-type-lookup";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mime-type-lookup");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<MimeTypeLookupPage />}>
            <ToolHelp path="/mime-type-lookup" />
        </ToolPageShell>
    );
}

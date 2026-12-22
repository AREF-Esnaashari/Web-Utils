import { LinkInBioBuilderPage } from "@/components/tools/link-in-bio-builder";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("link-in-bio-builder");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LinkInBioBuilderPage />}>
            <ToolHelp path="/link-in-bio-builder" />
        </ToolPageShell>
    );
}

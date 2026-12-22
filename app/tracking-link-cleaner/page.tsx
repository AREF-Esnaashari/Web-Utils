import { TrackingLinkCleanerPage } from "@/components/tools/tracking-link-cleaner";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tracking-link-cleaner");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TrackingLinkCleanerPage />}>
            <ToolHelp path="/tracking-link-cleaner" />
        </ToolPageShell>
    );
}

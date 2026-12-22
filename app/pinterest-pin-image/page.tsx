import { PinterestPinImagePage } from "@/components/tools/pinterest-pin-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pinterest-pin-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PinterestPinImagePage />}>
            <ToolHelp path="/pinterest-pin-image" />
        </ToolPageShell>
    );
}

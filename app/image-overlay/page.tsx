import { ImageOverlayPage } from "@/components/tools/image-overlay";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-overlay");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageOverlayPage />}>
            <ToolHelp path="/image-overlay" />
        </ToolPageShell>
    );
}

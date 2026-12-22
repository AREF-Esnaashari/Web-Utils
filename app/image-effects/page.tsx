import { ImageEffectsPage } from "@/components/tools/image-effects";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-effects");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageEffectsPage />}>
            <ToolHelp path="/image-effects" />
        </ToolPageShell>
    );
}

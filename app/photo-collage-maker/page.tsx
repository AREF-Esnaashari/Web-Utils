import { PhotoCollageMakerPage } from "@/components/tools/photo-collage-maker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("photo-collage-maker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PhotoCollageMakerPage />}>
            <ToolHelp path="/photo-collage-maker" />
        </ToolPageShell>
    );
}

import { PhotoToSketchPage } from "@/components/tools/photo-to-sketch";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("photo-to-sketch");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PhotoToSketchPage />}>
            <ToolHelp path="/photo-to-sketch" />
        </ToolPageShell>
    );
}

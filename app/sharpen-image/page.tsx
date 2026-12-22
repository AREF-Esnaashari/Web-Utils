import { SharpenImagePage } from "@/components/tools/sharpen-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sharpen-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SharpenImagePage />}>
            <ToolHelp path="/sharpen-image" />
        </ToolPageShell>
    );
}

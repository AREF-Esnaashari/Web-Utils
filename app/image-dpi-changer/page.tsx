import { ImageDpiChangerPage } from "@/components/tools/image-dpi-changer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-dpi-changer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageDpiChangerPage />}>
            <ToolHelp path="/image-dpi-changer" />
        </ToolPageShell>
    );
}

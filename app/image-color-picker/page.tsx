import { ImageColorPickerPage } from "@/components/tools/image-color-picker";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("image-color-picker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageColorPickerPage />}>
            <ToolHelp path="/image-color-picker" />
        </ToolPageShell>
    );
}

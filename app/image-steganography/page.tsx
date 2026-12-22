import { ImageSteganographyPage } from "@/components/tools/image-steganography";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-steganography");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageSteganographyPage />}>
            <ToolHelp path="/image-steganography" />
        </ToolPageShell>
    );
}

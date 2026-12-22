import { ImageToBase64Page } from "@/components/tools/image-to-base64";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-base64");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageToBase64Page />}>
            <ToolHelp path="/image-to-base64" />
        </ToolPageShell>
    );
}

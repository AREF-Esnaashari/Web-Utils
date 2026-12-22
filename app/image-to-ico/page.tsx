import { ImageToIcoPage } from "@/components/tools/image-to-ico";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-to-ico");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImageToIcoPage />}>
            <ToolHelp path="/image-to-ico" />
        </ToolPageShell>
    );
}

import { ImagesToGifPage } from "@/components/tools/images-to-gif";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("images-to-gif");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ImagesToGifPage />}>
            <ToolHelp path="/images-to-gif" />
        </ToolPageShell>
    );
}

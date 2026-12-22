import { GifToJpgPage } from "@/components/tools/gif-to-jpg";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gif-to-jpg");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<GifToJpgPage />}>
            <ToolHelp path="/gif-to-jpg" />
        </ToolPageShell>
    );
}

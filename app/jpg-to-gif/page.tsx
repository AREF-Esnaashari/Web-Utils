import { JpgToGifPage } from "@/components/tools/jpg-to-gif";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-gif");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<JpgToGifPage />}>
            <ToolHelp path="/jpg-to-gif" />
        </ToolPageShell>
    );
}

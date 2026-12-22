import { AddTextToGifPage } from "@/components/tools/add-text-to-gif";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-text-to-gif");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AddTextToGifPage />}>
            <ToolHelp path="/add-text-to-gif" />
        </ToolPageShell>
    );
}

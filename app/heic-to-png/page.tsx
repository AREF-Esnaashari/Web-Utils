import { HeicToPngPage } from "@/components/tools/heic-to-png";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HeicToPngPage />}>
            <ToolHelp path="/heic-to-png" />
        </ToolPageShell>
    );
}

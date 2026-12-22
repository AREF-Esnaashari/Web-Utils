import { HeicToWebpPage } from "@/components/tools/heic-to-webp";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-webp");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HeicToWebpPage />}>
            <ToolHelp path="/heic-to-webp" />
        </ToolPageShell>
    );
}

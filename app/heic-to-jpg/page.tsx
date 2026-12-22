import { HeicToJpgPage } from "@/components/tools/heic-to-jpg";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-jpg");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HeicToJpgPage />}>
            <ToolHelp path="/heic-to-jpg" />
        </ToolPageShell>
    );
}

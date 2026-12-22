import { PngToJpgPage } from "@/components/tools/png-to-jpg";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-jpg");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PngToJpgPage />}>
            <ToolHelp path="/png-to-jpg" />
        </ToolPageShell>
    );
}

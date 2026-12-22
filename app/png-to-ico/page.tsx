import { PngToIcoPage } from "@/components/tools/png-to-ico";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-ico");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PngToIcoPage />}>
            <ToolHelp path="/png-to-ico" />
        </ToolPageShell>
    );
}

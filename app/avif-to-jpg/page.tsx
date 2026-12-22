import { AvifToJpgPage } from "@/components/tools/avif-to-jpg";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("avif-to-jpg");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<AvifToJpgPage />}>
            <ToolHelp path="/avif-to-jpg" />
        </ToolPageShell>
    );
}

import { BlurImagePage } from "@/components/tools/blur-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("blur-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<BlurImagePage />}>
            <ToolHelp path="/blur-image" />
        </ToolPageShell>
    );
}

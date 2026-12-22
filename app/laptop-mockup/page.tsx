import { LaptopMockupPage } from "@/components/tools/laptop-mockup";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("laptop-mockup");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<LaptopMockupPage />}>
            <ToolHelp path="/laptop-mockup" />
        </ToolPageShell>
    );
}

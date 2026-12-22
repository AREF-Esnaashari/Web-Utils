import { RoundedCornersPage } from "@/components/tools/rounded-corners";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rounded-corners");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RoundedCornersPage />}>
            <ToolHelp path="/rounded-corners" />
        </ToolPageShell>
    );
}

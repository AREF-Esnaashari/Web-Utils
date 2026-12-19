import { IpRangeToCidrPage } from "@/components/tools/ip-range-to-cidr";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("ip-range-to-cidr");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<IpRangeToCidrPage />}>
            <ToolHelp path="/ip-range-to-cidr" />
        </ToolPageShell>
    );
}

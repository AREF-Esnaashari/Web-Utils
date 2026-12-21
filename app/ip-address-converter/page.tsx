import { IpAddressConverterPage } from "@/components/tools/ip-address-converter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ip-address-converter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<IpAddressConverterPage />}>
            <ToolHelp path="/ip-address-converter" />
        </ToolPageShell>
    );
}

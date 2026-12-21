import { IpAddressConverterPage } from "@/components/tools/ip-address-converter";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ip-address-converter");

export default function Page() {
    return <IpAddressConverterPage help={<ToolHelp path="/ip-address-converter" />} />;
}

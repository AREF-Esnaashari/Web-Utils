import { IpAddressConverterPage } from "@/components/tools/ip-address-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ip-address-converter");

export default function Page() {
    return <IpAddressConverterPage />;
}

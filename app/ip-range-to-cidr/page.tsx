import { IpRangeToCidrPage } from "@/components/tools/ip-range-to-cidr";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ip-range-to-cidr");

export default function Page() {
    return <IpRangeToCidrPage />;
}

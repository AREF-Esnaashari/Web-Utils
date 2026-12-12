import { AutoWhiteBalancePage } from "@/components/tools/auto-white-balance";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("auto-white-balance");

export default function Page() {
    return <AutoWhiteBalancePage />;
}

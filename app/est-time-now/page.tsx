import { EstTimeNowPage } from "@/components/tools/est-time-now";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("est-time-now");

export default function Page() {
    return <EstTimeNowPage />;
}

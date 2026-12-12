import { PstTimeNowPage } from "@/components/tools/pst-time-now";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pst-time-now");

export default function Page() {
    return <PstTimeNowPage />;
}

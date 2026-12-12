import { CstTimeNowPage } from "@/components/tools/cst-time-now";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cst-time-now");

export default function Page() {
    return <CstTimeNowPage />;
}

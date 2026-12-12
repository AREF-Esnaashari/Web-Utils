import { SepiaFilterPage } from "@/components/tools/sepia-filter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sepia-filter");

export default function Page() {
    return <SepiaFilterPage />;
}

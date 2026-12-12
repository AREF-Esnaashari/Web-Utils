import { PstToCstPage } from "@/components/tools/pst-to-cst";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pst-to-cst");

export default function Page() {
    return <PstToCstPage />;
}

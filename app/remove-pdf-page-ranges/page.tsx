import { RemovePdfPageRangesPage } from "@/components/tools/remove-pdf-page-ranges";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-pdf-page-ranges");

export default function Page() {
    return <RemovePdfPageRangesPage />;
}

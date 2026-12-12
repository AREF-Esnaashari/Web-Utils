import { ReorderPdfPagesPage } from "@/components/tools/reorder-pdf-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reorder-pdf-pages");

export default function Page() {
    return <ReorderPdfPagesPage />;
}

import { InsertBlankPdfPagesPage } from "@/components/tools/insert-blank-pdf-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("insert-blank-pdf-pages");

export default function Page() {
    return <InsertBlankPdfPagesPage />;
}

import { AddPdfPageNumbersPage } from "@/components/tools/add-pdf-page-numbers";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-pdf-page-numbers");

export default function Page() {
    return <AddPdfPageNumbersPage />;
}

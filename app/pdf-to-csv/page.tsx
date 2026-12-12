import { PdfToCsvPage } from "@/components/tools/pdf-to-csv";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-csv");

export default function Page() {
    return <PdfToCsvPage />;
}

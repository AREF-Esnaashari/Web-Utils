import { PdfDateStampPage } from "@/components/tools/pdf-date-stamp";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-date-stamp");

export default function Page() {
    return <PdfDateStampPage />;
}

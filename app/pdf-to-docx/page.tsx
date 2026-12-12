import { PdfToDocxPage } from "@/components/tools/pdf-to-docx";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-docx");

export default function Page() {
    return <PdfToDocxPage />;
}

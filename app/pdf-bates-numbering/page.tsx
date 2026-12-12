import { PdfBatesNumberingPage } from "@/components/tools/pdf-bates-numbering";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-bates-numbering");

export default function Page() {
    return <PdfBatesNumberingPage />;
}

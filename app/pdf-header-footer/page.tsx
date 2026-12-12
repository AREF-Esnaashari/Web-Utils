import { PdfHeaderFooterPage } from "@/components/tools/pdf-header-footer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-header-footer");

export default function Page() {
    return <PdfHeaderFooterPage />;
}

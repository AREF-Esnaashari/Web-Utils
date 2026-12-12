import { PdfBookletPage } from "@/components/tools/pdf-booklet";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-booklet");

export default function Page() {
    return <PdfBookletPage />;
}

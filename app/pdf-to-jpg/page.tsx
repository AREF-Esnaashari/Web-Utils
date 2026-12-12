import { PdfToJpgPage } from "@/components/tools/pdf-to-jpg";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-jpg");

export default function Page() {
    return <PdfToJpgPage />;
}

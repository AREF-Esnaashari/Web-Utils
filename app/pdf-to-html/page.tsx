import { PdfToHtmlPage } from "@/components/tools/pdf-to-html";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-html");

export default function Page() {
    return <PdfToHtmlPage />;
}

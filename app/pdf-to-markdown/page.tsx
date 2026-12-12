import { PdfToMarkdownPage } from "@/components/tools/pdf-to-markdown";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-markdown");

export default function Page() {
    return <PdfToMarkdownPage />;
}

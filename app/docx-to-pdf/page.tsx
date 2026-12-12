import { DocxToPdfPage } from "@/components/tools/docx-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("docx-to-pdf");

export default function Page() {
    return <DocxToPdfPage />;
}

import { PdfEditorPage } from "@/components/tools/pdf-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-editor");

export default function Page() {
    return <PdfEditorPage />;
}

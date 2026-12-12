import { PdfMetadataEditorPage } from "@/components/tools/pdf-metadata-editor";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-metadata-editor");

export default function Page() {
    return <PdfMetadataEditorPage />;
}

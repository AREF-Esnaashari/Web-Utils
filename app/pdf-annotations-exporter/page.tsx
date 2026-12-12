import { PdfAnnotationsExporterPage } from "@/components/tools/pdf-annotations-exporter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-annotations-exporter");

export default function Page() {
    return <PdfAnnotationsExporterPage />;
}

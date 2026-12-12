import { PdfSizeAnalyzerPage } from "@/components/tools/pdf-size-analyzer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-size-analyzer");

export default function Page() {
    return <PdfSizeAnalyzerPage />;
}

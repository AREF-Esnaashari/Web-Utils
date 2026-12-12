import { PdfVersionCheckerPage } from "@/components/tools/pdf-version-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-version-checker");

export default function Page() {
    return <PdfVersionCheckerPage />;
}

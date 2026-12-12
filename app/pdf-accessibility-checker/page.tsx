import { PdfAccessibilityCheckerPage } from "@/components/tools/pdf-accessibility-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-accessibility-checker");

export default function Page() {
    return <PdfAccessibilityCheckerPage />;
}

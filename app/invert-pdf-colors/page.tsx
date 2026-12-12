import { InvertPdfColorsPage } from "@/components/tools/invert-pdf-colors";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("invert-pdf-colors");

export default function Page() {
    return <InvertPdfColorsPage />;
}

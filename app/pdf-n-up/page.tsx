import { PdfNUpPage } from "@/components/tools/pdf-n-up";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-n-up");

export default function Page() {
    return <PdfNUpPage />;
}

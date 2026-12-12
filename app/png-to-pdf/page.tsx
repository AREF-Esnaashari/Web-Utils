import { PngToPdfPage } from "@/components/tools/png-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-pdf");

export default function Page() {
    return <PngToPdfPage />;
}

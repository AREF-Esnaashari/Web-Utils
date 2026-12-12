import { GrayscalePdfPage } from "@/components/tools/grayscale-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("grayscale-pdf");

export default function Page() {
    return <GrayscalePdfPage />;
}

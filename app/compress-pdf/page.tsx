import { CompressPdfPage } from "@/components/tools/compress-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-pdf");

export default function Page() {
    return <CompressPdfPage />;
}

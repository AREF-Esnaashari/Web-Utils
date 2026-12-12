import { CompressPdfToSizePage } from "@/components/tools/compress-pdf-to-size";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-pdf-to-size");

export default function Page() {
    return <CompressPdfToSizePage />;
}

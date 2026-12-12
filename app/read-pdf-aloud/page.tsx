import { ReadPdfAloudPage } from "@/components/tools/read-pdf-aloud";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("read-pdf-aloud");

export default function Page() {
    return <ReadPdfAloudPage />;
}

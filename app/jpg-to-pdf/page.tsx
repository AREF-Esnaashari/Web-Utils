import { JpgToPdfPage } from "@/components/tools/jpg-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-pdf");

export default function Page() {
    return <JpgToPdfPage />;
}

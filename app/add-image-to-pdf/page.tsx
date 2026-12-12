import { AddImageToPdfPage } from "@/components/tools/add-image-to-pdf";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-image-to-pdf");

export default function Page() {
    return <AddImageToPdfPage />;
}

import { RemovePdfMetadataPage } from "@/components/tools/remove-pdf-metadata";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-pdf-metadata");

export default function Page() {
    return <RemovePdfMetadataPage />;
}

import { OfficeMetadataRemoverPage } from "@/components/tools/office-metadata-remover";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("office-metadata-remover");

export default function Page() {
    return <OfficeMetadataRemoverPage />;
}

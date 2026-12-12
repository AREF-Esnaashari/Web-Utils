import { DeletePdfPagesPage } from "@/components/tools/delete-pdf-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("delete-pdf-pages");

export default function Page() {
    return <DeletePdfPagesPage />;
}

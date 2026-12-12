import { RemoveBlankPdfPagesPage } from "@/components/tools/remove-blank-pdf-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("remove-blank-pdf-pages");

export default function Page() {
    return <RemoveBlankPdfPagesPage />;
}

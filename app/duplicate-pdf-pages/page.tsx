import { DuplicatePdfPagesPage } from "@/components/tools/duplicate-pdf-pages";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duplicate-pdf-pages");

export default function Page() {
    return <DuplicatePdfPagesPage />;
}

import { AddPdfMarginsPage } from "@/components/tools/add-pdf-margins";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-pdf-margins");

export default function Page() {
    return <AddPdfMarginsPage />;
}

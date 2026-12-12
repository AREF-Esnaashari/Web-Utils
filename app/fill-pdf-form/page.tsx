import { FillPdfFormPage } from "@/components/tools/fill-pdf-form";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fill-pdf-form");

export default function Page() {
    return <FillPdfFormPage />;
}

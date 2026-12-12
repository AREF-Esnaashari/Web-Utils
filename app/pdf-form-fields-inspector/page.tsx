import { PdfFormFieldsInspectorPage } from "@/components/tools/pdf-form-fields-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-form-fields-inspector");

export default function Page() {
    return <PdfFormFieldsInspectorPage />;
}

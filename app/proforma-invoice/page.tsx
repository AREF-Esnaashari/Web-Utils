import { ProformaInvoicePage } from "@/components/tools/proforma-invoice";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("proforma-invoice");

export default function Page() {
    return <ProformaInvoicePage />;
}

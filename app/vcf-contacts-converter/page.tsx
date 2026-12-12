import { VcfContactsConverterPage } from "@/components/tools/vcf-contacts-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vcf-contacts-converter");

export default function Page() {
    return <VcfContactsConverterPage />;
}

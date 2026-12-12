import { PemDerConverterPage } from "@/components/tools/pem-der-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pem-der-converter");

export default function Page() {
    return <PemDerConverterPage />;
}

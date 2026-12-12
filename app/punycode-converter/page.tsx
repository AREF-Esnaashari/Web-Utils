import { PunycodeConverterPage } from "@/components/tools/punycode-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("punycode-converter");

export default function Page() {
    return <PunycodeConverterPage />;
}

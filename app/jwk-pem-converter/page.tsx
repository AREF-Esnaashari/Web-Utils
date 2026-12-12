import { JwkPemConverterPage } from "@/components/tools/jwk-pem-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwk-pem-converter");

export default function Page() {
    return <JwkPemConverterPage />;
}

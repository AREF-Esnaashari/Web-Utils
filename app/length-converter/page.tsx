import { LengthConverterPage } from "@/components/tools/length-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("length-converter");

export default function Page() {
    return <LengthConverterPage />;
}

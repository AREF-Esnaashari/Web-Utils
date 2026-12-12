import { RomanNumeralConverterPage } from "@/components/tools/roman-numeral-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("roman-numeral-converter");

export default function Page() {
    return <RomanNumeralConverterPage />;
}

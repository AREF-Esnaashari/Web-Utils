import { CookingConverterPage } from "@/components/tools/cooking-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("cooking-converter");

export default function Page() {
    return <CookingConverterPage />;
}

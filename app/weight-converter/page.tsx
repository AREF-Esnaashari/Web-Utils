import { WeightConverterPage } from "@/components/tools/weight-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("weight-converter");

export default function Page() {
    return <WeightConverterPage />;
}

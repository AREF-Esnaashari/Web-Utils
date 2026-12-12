import { BatchImageConverterPage } from "@/components/tools/batch-image-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("batch-image-converter");

export default function Page() {
    return <BatchImageConverterPage />;
}

import { ImageConverterPage } from "@/components/tools/image-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-converter");

export default function Page() {
    return <ImageConverterPage />;
}

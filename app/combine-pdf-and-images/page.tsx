import { CombinePdfAndImagesPage } from "@/components/tools/combine-pdf-and-images";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("combine-pdf-and-images");

export default function Page() {
    return <CombinePdfAndImagesPage />;
}

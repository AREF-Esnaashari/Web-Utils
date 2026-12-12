import { ImageSplitterPage } from "@/components/tools/image-splitter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("image-splitter");

export default function Page() {
    return <ImageSplitterPage />;
}

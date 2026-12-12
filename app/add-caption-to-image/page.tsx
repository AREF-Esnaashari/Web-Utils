import { AddCaptionToImagePage } from "@/components/tools/add-caption-to-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-caption-to-image");

export default function Page() {
    return <AddCaptionToImagePage />;
}

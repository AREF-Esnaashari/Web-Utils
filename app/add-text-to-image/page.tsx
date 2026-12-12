import { AddTextToImagePage } from "@/components/tools/add-text-to-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-text-to-image");

export default function Page() {
    return <AddTextToImagePage />;
}

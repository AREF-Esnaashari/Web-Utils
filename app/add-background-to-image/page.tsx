import { AddBackgroundToImagePage } from "@/components/tools/add-background-to-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-background-to-image");

export default function Page() {
    return <AddBackgroundToImagePage />;
}

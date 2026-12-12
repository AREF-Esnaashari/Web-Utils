import { AddLogoToImagePage } from "@/components/tools/add-logo-to-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-logo-to-image");

export default function Page() {
    return <AddLogoToImagePage />;
}

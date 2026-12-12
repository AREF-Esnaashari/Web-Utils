import { PinterestPinImagePage } from "@/components/tools/pinterest-pin-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pinterest-pin-image");

export default function Page() {
    return <PinterestPinImagePage />;
}

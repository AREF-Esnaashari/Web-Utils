import { XHeaderImagePage } from "@/components/tools/x-header-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("x-header-image");

export default function Page() {
    return <XHeaderImagePage />;
}

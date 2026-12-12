import { Base64ToImagePage } from "@/components/tools/base64-to-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("base64-to-image");

export default function Page() {
    return <Base64ToImagePage />;
}

import { ColorizeImagePage } from "@/components/tools/colorize-image";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("colorize-image");

export default function Page() {
    return <ColorizeImagePage />;
}

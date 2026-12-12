import { PngToGifPage } from "@/components/tools/png-to-gif";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-gif");

export default function Page() {
    return <PngToGifPage />;
}

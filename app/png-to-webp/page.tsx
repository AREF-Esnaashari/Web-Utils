import { PngToWebpPage } from "@/components/tools/png-to-webp";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-webp");

export default function Page() {
    return <PngToWebpPage />;
}

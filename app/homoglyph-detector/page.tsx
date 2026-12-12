import { HomoglyphDetectorPage } from "@/components/tools/homoglyph-detector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("homoglyph-detector");

export default function Page() {
    return <HomoglyphDetectorPage />;
}

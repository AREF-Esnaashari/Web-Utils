import { InvertColorsPage } from "@/components/tools/invert-colors";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("invert-colors");

export default function Page() {
    return <InvertColorsPage />;
}

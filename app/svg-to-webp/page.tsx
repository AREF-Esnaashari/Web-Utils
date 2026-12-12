import { SvgToWebpPage } from "@/components/tools/svg-to-webp";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-to-webp");

export default function Page() {
    return <SvgToWebpPage />;
}

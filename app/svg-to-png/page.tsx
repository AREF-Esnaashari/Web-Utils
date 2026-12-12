import { SvgToPngPage } from "@/components/tools/svg-to-png";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-to-png");

export default function Page() {
    return <SvgToPngPage />;
}

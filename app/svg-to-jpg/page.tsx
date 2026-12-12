import { SvgToJpgPage } from "@/components/tools/svg-to-jpg";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("svg-to-jpg");

export default function Page() {
    return <SvgToJpgPage />;
}

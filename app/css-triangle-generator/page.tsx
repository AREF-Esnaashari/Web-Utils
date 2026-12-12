import { CssTriangleGeneratorPage } from "@/components/tools/css-triangle-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-triangle-generator");

export default function Page() {
    return <CssTriangleGeneratorPage />;
}

import { CssClampGeneratorPage } from "@/components/tools/css-clamp-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-clamp-generator");

export default function Page() {
    return <CssClampGeneratorPage />;
}

import { CssLoaderGeneratorPage } from "@/components/tools/css-loader-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-loader-generator");

export default function Page() {
    return <CssLoaderGeneratorPage />;
}

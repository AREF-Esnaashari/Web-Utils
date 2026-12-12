import { CssButtonGeneratorPage } from "@/components/tools/css-button-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-button-generator");

export default function Page() {
    return <CssButtonGeneratorPage />;
}

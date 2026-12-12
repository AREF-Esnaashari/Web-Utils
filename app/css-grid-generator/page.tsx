import { CssGridGeneratorPage } from "@/components/tools/css-grid-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-grid-generator");

export default function Page() {
    return <CssGridGeneratorPage />;
}

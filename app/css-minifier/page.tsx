import { CssMinifierPage } from "@/components/tools/css-minifier";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-minifier");

export default function Page() {
    return <CssMinifierPage />;
}

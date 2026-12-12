import { CssFilterFromColorPage } from "@/components/tools/css-filter-from-color";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-filter-from-color");

export default function Page() {
    return <CssFilterFromColorPage />;
}

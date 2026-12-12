import { CssPlaygroundPage } from "@/components/tools/css-playground";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("css-playground");

export default function Page() {
    return <CssPlaygroundPage />;
}

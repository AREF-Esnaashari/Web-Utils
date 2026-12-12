import { JavascriptMinifierPage } from "@/components/tools/javascript-minifier";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("javascript-minifier");

export default function Page() {
    return <JavascriptMinifierPage />;
}

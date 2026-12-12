import { ZipBrowserPage } from "@/components/tools/zip-browser";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("zip-browser");

export default function Page() {
    return <ZipBrowserPage />;
}

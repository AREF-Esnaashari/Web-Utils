import { PngToIcoPage } from "@/components/tools/png-to-ico";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-ico");

export default function Page() {
    return <PngToIcoPage />;
}

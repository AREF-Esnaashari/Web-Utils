import { GzipToolPage } from "@/components/tools/gzip-tool";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("gzip-tool");

export default function Page() {
    return <GzipToolPage />;
}

import { InterleavePdfScansPage } from "@/components/tools/interleave-pdf-scans";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("interleave-pdf-scans");

export default function Page() {
    return <InterleavePdfScansPage />;
}

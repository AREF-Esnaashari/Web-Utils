import { TrackingLinkCleanerPage } from "@/components/tools/tracking-link-cleaner";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("tracking-link-cleaner");

export default function Page() {
    return <TrackingLinkCleanerPage />;
}

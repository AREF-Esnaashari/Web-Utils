import { HearingTestPage } from "@/components/tools/hearing-test";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hearing-test");

export default function Page() {
    return <HearingTestPage />;
}

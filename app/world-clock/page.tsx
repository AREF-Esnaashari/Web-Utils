import { WorldClockPage } from "@/components/tools/world-clock";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("world-clock");

export default function Page() {
    return <WorldClockPage />;
}

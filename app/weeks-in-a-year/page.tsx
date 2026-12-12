import { WeeksInAYearPage } from "@/components/tools/weeks-in-a-year";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("weeks-in-a-year");

export default function Page() {
    return <WeeksInAYearPage />;
}

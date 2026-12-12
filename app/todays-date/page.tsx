import { TodaysDatePage } from "@/components/tools/todays-date";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("todays-date");

export default function Page() {
    return <TodaysDatePage />;
}

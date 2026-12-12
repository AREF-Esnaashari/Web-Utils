import { NightcoreMakerPage } from "@/components/tools/nightcore-maker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nightcore-maker");

export default function Page() {
    return <NightcoreMakerPage />;
}

import { RoundedCornersPage } from "@/components/tools/rounded-corners";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rounded-corners");

export default function Page() {
    return <RoundedCornersPage />;
}

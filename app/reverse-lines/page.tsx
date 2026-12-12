import { ReverseLinesPage } from "@/components/tools/reverse-lines";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-lines");

export default function Page() {
    return <ReverseLinesPage />;
}

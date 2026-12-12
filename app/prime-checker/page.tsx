import { PrimeCheckerPage } from "@/components/tools/prime-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("prime-checker");

export default function Page() {
    return <PrimeCheckerPage />;
}

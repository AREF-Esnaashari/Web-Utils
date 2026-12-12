import { OhmsLawPage } from "@/components/tools/ohms-law";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ohms-law");

export default function Page() {
    return <OhmsLawPage />;
}

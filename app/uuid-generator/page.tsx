import { UuidGeneratorPage } from "@/components/tools/uuid-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("uuid-generator");

export default function Page() {
    return <UuidGeneratorPage />;
}

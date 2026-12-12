import { MimeTypeLookupPage } from "@/components/tools/mime-type-lookup";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("mime-type-lookup");

export default function Page() {
    return <MimeTypeLookupPage />;
}

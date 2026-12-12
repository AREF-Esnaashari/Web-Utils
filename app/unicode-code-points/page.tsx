import { UnicodeCodePointsPage } from "@/components/tools/unicode-code-points";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unicode-code-points");

export default function Page() {
    return <UnicodeCodePointsPage />;
}

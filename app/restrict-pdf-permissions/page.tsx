import { RestrictPdfPermissionsPage } from "@/components/tools/restrict-pdf-permissions";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("restrict-pdf-permissions");

export default function Page() {
    return <RestrictPdfPermissionsPage />;
}

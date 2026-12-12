import { OdtViewerPage } from "@/components/tools/odt-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("odt-viewer");

export default function Page() {
    return <OdtViewerPage />;
}

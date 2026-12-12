import { PdfPageOrganizerPage } from "@/components/tools/pdf-page-organizer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-page-organizer");

export default function Page() {
    return <PdfPageOrganizerPage />;
}

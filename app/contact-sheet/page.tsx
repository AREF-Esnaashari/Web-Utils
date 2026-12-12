import { ContactSheetPage } from "@/components/tools/contact-sheet";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("contact-sheet");

export default function Page() {
    return <ContactSheetPage />;
}

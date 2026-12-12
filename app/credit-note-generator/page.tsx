import { CreditNoteGeneratorPage } from "@/components/tools/credit-note-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("credit-note-generator");

export default function Page() {
    return <CreditNoteGeneratorPage />;
}

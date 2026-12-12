import { LabelSheetPrinterPage } from "@/components/tools/label-sheet-printer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("label-sheet-printer");

export default function Page() {
    return <LabelSheetPrinterPage />;
}

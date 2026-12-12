import { TimesheetToInvoicePage } from "@/components/tools/timesheet-to-invoice";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("timesheet-to-invoice");

export default function Page() {
    return <TimesheetToInvoicePage />;
}

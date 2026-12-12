import { ExpenseReportPage } from "@/components/tools/expense-report";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("expense-report");

export default function Page() {
    return <ExpenseReportPage />;
}

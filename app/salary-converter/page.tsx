import { SalaryConverterPage } from "@/components/tools/salary-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("salary-converter");

export default function Page() {
    return <SalaryConverterPage />;
}

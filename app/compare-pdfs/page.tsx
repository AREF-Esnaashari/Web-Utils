import { ComparePdfsPage } from "@/components/tools/compare-pdfs";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compare-pdfs");

export default function Page() {
    return <ComparePdfsPage />;
}

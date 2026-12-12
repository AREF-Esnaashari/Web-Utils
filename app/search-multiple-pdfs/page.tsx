import { SearchMultiplePdfsPage } from "@/components/tools/search-multiple-pdfs";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("search-multiple-pdfs");

export default function Page() {
    return <SearchMultiplePdfsPage />;
}

import { ParquetViewerPage } from "@/components/tools/parquet-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("parquet-viewer");

export default function Page() {
    return <ParquetViewerPage />;
}

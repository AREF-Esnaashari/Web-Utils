import { HttpStatusCodesPage } from "@/components/tools/http-status-codes";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("http-status-codes");

export default function Page() {
    return <HttpStatusCodesPage />;
}

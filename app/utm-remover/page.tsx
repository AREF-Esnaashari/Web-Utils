import { UtmRemoverPage } from "@/components/tools/utm-remover";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("utm-remover");

export default function Page() {
    return <UtmRemoverPage />;
}

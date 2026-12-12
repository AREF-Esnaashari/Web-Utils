import { BomRemoverPage } from "@/components/tools/bom-remover";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("bom-remover");

export default function Page() {
    return <BomRemoverPage />;
}

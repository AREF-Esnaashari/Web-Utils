import { VocalRemoverPage } from "@/components/tools/vocal-remover";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("vocal-remover");

export default function Page() {
    return <VocalRemoverPage />;
}

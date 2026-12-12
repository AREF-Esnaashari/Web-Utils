import { ChromaKeyRemoverPage } from "@/components/tools/chroma-key-remover";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("chroma-key-remover");

export default function Page() {
    return <ChromaKeyRemoverPage />;
}

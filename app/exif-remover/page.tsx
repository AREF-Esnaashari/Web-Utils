import { ExifRemoverPage } from "@/components/tools/exif-remover";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("exif-remover");

export default function Page() {
    return <ExifRemoverPage />;
}

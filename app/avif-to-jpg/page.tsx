import { AvifToJpgPage } from "@/components/tools/avif-to-jpg";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("avif-to-jpg");

export default function Page() {
    return <AvifToJpgPage />;
}

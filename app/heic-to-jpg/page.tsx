import { HeicToJpgPage } from "@/components/tools/heic-to-jpg";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("heic-to-jpg");

export default function Page() {
    return <HeicToJpgPage />;
}

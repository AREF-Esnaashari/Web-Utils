import { JpgToGifPage } from "@/components/tools/jpg-to-gif";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jpg-to-gif");

export default function Page() {
    return <JpgToGifPage />;
}

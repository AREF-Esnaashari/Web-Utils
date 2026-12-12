import { AddTextToGifPage } from "@/components/tools/add-text-to-gif";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-text-to-gif");

export default function Page() {
    return <AddTextToGifPage />;
}

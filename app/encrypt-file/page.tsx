import { EncryptFilePage } from "@/components/tools/encrypt-file";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypt-file");

export default function Page() {
    return <EncryptFilePage />;
}

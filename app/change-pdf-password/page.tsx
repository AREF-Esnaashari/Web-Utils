import { ChangePdfPasswordPage } from "@/components/tools/change-pdf-password";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("change-pdf-password");

export default function Page() {
    return <ChangePdfPasswordPage />;
}

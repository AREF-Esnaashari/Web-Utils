import { PasswordStrengthCheckerPage } from "@/components/tools/password-strength-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("password-strength-checker");

export default function Page() {
    return <PasswordStrengthCheckerPage />;
}

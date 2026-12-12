import { PalindromeCheckerPage } from "@/components/tools/palindrome-checker";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("palindrome-checker");

export default function Page() {
    return <PalindromeCheckerPage />;
}

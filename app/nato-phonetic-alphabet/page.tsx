import { NatoPhoneticAlphabetPage } from "@/components/tools/nato-phonetic-alphabet";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("nato-phonetic-alphabet");

export default function Page() {
    return <NatoPhoneticAlphabetPage />;
}

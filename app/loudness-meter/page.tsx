import { LoudnessMeterPage } from "@/components/tools/loudness-meter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("loudness-meter");

export default function Page() {
    return <LoudnessMeterPage />;
}

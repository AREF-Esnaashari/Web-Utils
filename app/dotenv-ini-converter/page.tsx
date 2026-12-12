import { DotenvIniConverterPage } from "@/components/tools/dotenv-ini-converter";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dotenv-ini-converter");

export default function Page() {
    return <DotenvIniConverterPage />;
}

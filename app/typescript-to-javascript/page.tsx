import { TypescriptToJavascriptPage } from "@/components/tools/typescript-to-javascript";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("typescript-to-javascript");

export default function Page() {
    return <TypescriptToJavascriptPage />;
}

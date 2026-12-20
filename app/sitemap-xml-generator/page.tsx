import { SitemapXmlGeneratorPage } from "@/components/tools/sitemap-xml-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("sitemap-xml-generator");

export default function Page() {
    return <SitemapXmlGeneratorPage />;
}

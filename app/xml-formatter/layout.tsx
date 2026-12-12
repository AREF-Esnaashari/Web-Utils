import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("xml");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="xml">{children}</FormatToolLayout>;
}

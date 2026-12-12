import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("html");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="html">{children}</FormatToolLayout>;
}

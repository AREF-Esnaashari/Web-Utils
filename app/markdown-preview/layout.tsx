import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("markdown");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="markdown">{children}</FormatToolLayout>;
}

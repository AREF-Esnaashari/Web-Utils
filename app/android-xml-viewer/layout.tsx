import { FormatToolLayout, formatMetadata } from "@/components/view/format-tool";

export const metadata = formatMetadata("android-xml");

export default function Layout({ children }: { children: React.ReactNode }) {
    return <FormatToolLayout format="android-xml">{children}</FormatToolLayout>;
}

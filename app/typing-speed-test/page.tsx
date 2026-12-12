import { TypingSpeedTestPage } from "@/components/tools/typing-speed-test";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("typing-speed-test");

export default function Page() {
    return <TypingSpeedTestPage />;
}

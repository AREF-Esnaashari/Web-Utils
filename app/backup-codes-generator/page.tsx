import { BackupCodesGeneratorPage } from "@/components/tools/backup-codes-generator";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("backup-codes-generator");

export default function Page() {
    return <BackupCodesGeneratorPage />;
}

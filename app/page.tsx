import type { Metadata } from 'next';
import ToolsListingPageClient from './page-client';
import { metadataAlternates } from '@/lib/i18n/locale-url';

export const metadata: Metadata = {
  title: 'Web Utils | Free Offline Browser Tools',
  description: 'Free tools for PDFs, images, video, audio, code and data that run offline in your browser. No uploads, no sign-up — your files never leave this device.',
  alternates: metadataAlternates('/'),
};

export default function Page() {
  return <ToolsListingPageClient />;
}

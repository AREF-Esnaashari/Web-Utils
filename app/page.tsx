import type { Metadata } from 'next';
import ToolsListingPageClient from './page-client';
import { metadataAlternates } from '@/lib/locale-url';

export const metadata: Metadata = {
  title: 'Web Utils | 800+ Free Offline Browser Tools',
  description: '800+ free tools for PDFs, images, video, audio, code and data that run offline in your browser. No uploads, no sign-up — your files never leave this device.',
  alternates: metadataAlternates('/'),
};

export default function Page() {
  return <ToolsListingPageClient />;
}

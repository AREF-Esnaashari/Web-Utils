import { MetadataRoute } from 'next';
import { withBasePath } from '@/lib/base-path';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Web Utils — Developer Tools',
        short_name: 'Web Utils',
        description:
            'A suite of fast, free developer tools for editing, previewing, formatting, and converting code — all in your browser.',
        start_url: withBasePath('/'),
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        // SVG only: the rounded tile for normal use, and a full-bleed version
        // whose mark sits inside the safe zone for launchers that crop icons.
        icons: [
            { src: withBasePath('/logo.svg'), sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
            { src: withBasePath('/icons/maskable.svg'), sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
        ],
    };
}

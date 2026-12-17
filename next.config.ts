import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: 'export',
    // Set only for PR previews, which live in a sub-folder (see lib/base-path.ts).
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
    images: {
        unoptimized: true,
    },
    experimental: {
        // These ship as large barrel files; per-icon/per-primitive imports keep them out of the shared bundle.
        optimizePackageImports: ['lucide-react', 'date-fns', 'recharts'],
        cpus: 4,
    },
};

export default nextConfig;

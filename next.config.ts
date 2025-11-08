import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
    // Performance optimizations
    //output: 'standalone',
    //poweredByHeader: false,
    //compress: false,

    async headers() {
        return [
        ];
    }
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

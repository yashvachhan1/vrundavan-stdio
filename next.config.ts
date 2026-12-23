import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Page addresses end in a slash, as in the sitemap: /packages/
  trailingSlash: true,
  poweredByHeader: false,
  turbopack: { root: path.resolve('.') },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static Export for Hostinger */
  output: 'export',

  /* Disable features not supported in static export */
  images: {
    unoptimized: true, // Required for static export
  },

  /* React Compiler */
  reactCompiler: true,

  /* Compression */
  compress: true,

  /* Trailing Slash — export pages as dir/index.html so Apache serves them */
  trailingSlash: true,

  /* Power by header */
  poweredByHeader: false,

  /* Generate ETags for better caching */
  generateEtags: true,

  /* Build-time public environment defaults for static export */
  env: {
    NEXT_PUBLIC_GTM_ID: process.env.NEXT_PUBLIC_GTM_ID || 'GTM-MHCL2XW2',
  },
};

export default nextConfig;

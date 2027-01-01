import { securityHeaders } from './security-headers.mjs'

const blogOrigin = (process.env.BLOG_ORIGIN || 'https://blog.digitalrakshak.com').replace(/\/+$/, '')

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/blogs',
        destination: `${blogOrigin}/blogs`,
      },
      {
        source: '/blogs/:path*',
        destination: `${blogOrigin}/blogs/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders({
          development: process.env.NODE_ENV === 'development',
          indexable: process.env.SITE_INDEXABLE === 'true',
        }),
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/mnrl-verification',
        destination: '/mnrl-check-api',
        permanent: true,
      },
      {
        source: '/reverse-geocodes',
        destination: '/reverse-geocode-api',
        permanent: true,
      },
      {
        source: '/kyc-ocr',
        destination: '/kyc-ocr-plus-api',
        permanent: true,
      },
      {
        source: '/passport-verification',
        destination: '/passport-verification-api',
        permanent: true,
      },
    ];
  },
}

export default nextConfig

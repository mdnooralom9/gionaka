/** @type {import('next').NextConfig} */
const staticExport = process.env.GIONAKA_STATIC_EXPORT === '1'
const nextConfig = {
  ...(staticExport ? { output: 'export', trailingSlash: true } : {}),
  images: {
    unoptimized: staticExport,
    formats: ['image/webp'],
    qualities: [75, 80],
  },
  ...(!staticExport ? { async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ]
  } } : {}),
}

export default nextConfig

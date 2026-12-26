/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    return [{ source: '/resume/:path*', destination: '/about/', permanent: true }];
  },
  async rewrites() {
    const wantsMarkdown = [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }];
    return {
      beforeFiles: [
        { source: '/index.md', destination: '/md' },
        { source: '/:path*.md', destination: '/md/:path*' },
        { source: '/', has: wantsMarkdown, destination: '/md' },
        { source: '/:path((?!api/|_next/|assets/|md(?:/|$))[^.]*)', has: wantsMarkdown, destination: '/md/:path*' },
      ],
    };
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};
export default nextConfig;

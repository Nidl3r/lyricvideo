/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { serverActions: false },
  output: 'standalone',
  async headers(){
    return [
      { source: '/renders/:path*', headers:[{ key:'Cache-Control', value:'public, max-age=31536000, immutable' }]}
    ]
  }
}
export default nextConfig

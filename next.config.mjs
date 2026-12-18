/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/projects/1", destination: "/projects/meqasa-v2", permanent: true },
      { source: "/projects/2", destination: "/projects/bonsu-capital", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;

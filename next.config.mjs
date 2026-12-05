/** @type {import('next').NextConfig} */
const nextConfig = {
  // old URLs keep working
  async redirects() {
    return [
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/blogs/:id", destination: "/blog/:id", permanent: true },
    ];
  },
};

export default nextConfig;

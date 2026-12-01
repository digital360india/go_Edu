/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com"],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // trailingSlash: true,
  async redirects() {
    return [
      {
        source: "/blogs/:slug",
        destination: "https://blog.goedu.in/:slug",
        basePath: false,
        permanent: false,
      },
      {
        source: "/blogs",
        destination: "https://blog.goedu.in",
        basePath: false,
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
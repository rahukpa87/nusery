/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // optional if you use Unsplash too
      },
      {
        protocol: "https",
        hostname: "www.svgrepo.com", // for Google icon
      },
    ],
  },
};

module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "mir-s3-cdn-cf.behance.net" },
      { protocol: "https", hostname: "drive.google.com" },
      { protocol: "https", hostname: "img.itch.zone" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "play-lh.googleusercontent.com" },
    ],
  },
}

module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kdoqjikswrjbiuasxfaa.supabase.co",
      },
      {
        protocol: "https",
        hostname: "hfyukrucjghryaycgedy.supabase.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  poweredByHeader: false,
  reactStrictMode: true,
}

export default nextConfig

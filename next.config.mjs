/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export for GitHub Pages (output goes to ./out)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

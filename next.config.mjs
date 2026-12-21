/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Cloudflare Pages serves a static build; there is no Next server there.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

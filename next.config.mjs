/** @type {import('next').NextConfig} */
const nextConfig = { reactStrictMode: true, poweredByHeader: false };
nextConfig.outputFileTracingRoot = process.cwd();
export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Allow production builds to complete even with type errors.
    // Type checking is done separately via lint.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;

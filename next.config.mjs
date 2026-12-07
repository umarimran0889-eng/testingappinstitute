/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];

const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/programme", destination: "/programmes/applied-ai", permanent: true },
      { source: "/full-stack", destination: "/programmes/full-stack", permanent: true },
      { source: "/digital-marketing", destination: "/programmes/digital-marketing", permanent: true },
      { source: "/graphic-design", destination: "/programmes/graphic-design", permanent: true },
      { source: "/ecommerce", destination: "/programmes/ecommerce", permanent: true },
    ];
  },
};
export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for Firebase Hosting. Old .html URL redirects live in firebase.json.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;

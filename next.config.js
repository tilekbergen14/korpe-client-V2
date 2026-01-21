module.exports = {
  reactStrictMode: true,
  env: {
    server: process.env.NEXT_PUBLIC_API_URL,
  },
  images: {
    domains: ["localhost"],
  },
};
